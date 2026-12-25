import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db/index.js';
import {
	encounters, statusHistory, encounterOdontograms,
	odontogramTeeth, odontogramSurfaces, odontogramRestorations, odontogramRestorationSurfaces,
	odontogramDiagnoses, odontogramProcedures,
	encounterDiagnoses, encounterProcedures,
	encounterPrescriptions, encounterEducation,
	encounterReferrals, encounterItems, items, patients, users, terminologyMaster, documents, doctorSuster
} from '$lib/server/db/schema.js';
import { eq, and, sql, inArray } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import { emitEncounterEvent, emitQueueEvent } from '$lib/server/realtime/realtimeService.js';
import { getOrCreateTerminology } from '$lib/server/db/terminology.js';
import {
	syncEncounterToSatusehat,
	syncEncounterChiefComplaintCondition,
	syncEncounterDiagnosisConditions,
	syncEncounterPrescriptionsToSatusehat,
	syncEncounterOdontogramObservations,
	syncEncounterProceduresToSatusehat,
	syncEncounterEducationToSatusehat,
	syncEncounterReferralsToSatusehat
} from '$lib/server/satusehat.js';

// GET /api/encounters/[id] - full encounter detail
export async function GET({ params }) {
	try {
		const [encounter] = await db.select({
			encounter: encounters,
			patient: patients,
			patient_name: patients.nama_lengkap,
			patient_nik: patients.nik,
			patient_birth_date: patients.birth_date,
			patient_gender: patients.gender,
			patient_handphone: patients.handphone,
			patient_address: patients.address,
			patient_email: patients.email,
			patient_blood_type: patients.blood_type,
			patient_rhesus: patients.rhesus,
			patient_pregnancy_status: patients.pregnancy_status,
			patient_tekanan_darah: patients.tekanan_darah,
			doctor_name: users.name,
			doctor_code: users.doctor_code,
			encounter_reason_code: terminologyMaster.code,
			encounter_reason_display: terminologyMaster.display
		})
			.from(encounters)
			.leftJoin(patients, eq(encounters.patient_id, patients.id))
			.leftJoin(users, eq(encounters.doctor_id, users.id))
			.leftJoin(terminologyMaster, eq(encounters.encounter_reason_id, terminologyMaster.id))
			.where(eq(encounters.id, params.id))
			.limit(1);

		if (!encounter) {
			return json({ error: 'Encounter not found' }, { status: 404 });
		}

		const referrals = await db.select().from(encounterReferrals)
			.where(eq(encounterReferrals.encounter_id, params.id));

		const encounter_items_data = await db.select({
			id: encounterItems.id,
			encounter_id: encounterItems.encounter_id,
			item_id: encounterItems.item_id,
			quantity: encounterItems.quantity,
			price_at_time: encounterItems.price_at_time,
			subtotal: encounterItems.subtotal,
			created_at: encounterItems.created_at,
			name: items.name,
			item_group: items.item_group,
			denomination: items.denomination
		})
			.from(encounterItems)
			.leftJoin(items, eq(encounterItems.item_id, items.id))
			.where(eq(encounterItems.encounter_id, params.id));

		const odontograms = await db.select().from(encounterOdontograms)
			.where(eq(encounterOdontograms.encounter_id, params.id));

		// Odontogram details — query new normalized tables and flatten for frontend compatibility
		let odontoDetails = [];
		if (odontograms.length > 0) {
			const odontoId = odontograms[0].id;

			// Fetch teeth
			const teeth = await db.select().from(odontogramTeeth)
				.where(eq(odontogramTeeth.odontogram_id, odontoId));

			for (const tooth of teeth) {
				// Fetch surfaces for this tooth
				const surfaces = await db.select().from(odontogramSurfaces)
					.where(eq(odontogramSurfaces.tooth_id, tooth.id));

				// Fetch restorations for this tooth + their surface mappings
				const restorations = await db.select().from(odontogramRestorations)
					.where(eq(odontogramRestorations.tooth_id, tooth.id));

				// Build surface→restoration map via junction table
				const surfaceRestorationMap = {};
				for (const rest of restorations) {
					const junctions = await db.select().from(odontogramRestorationSurfaces)
						.where(eq(odontogramRestorationSurfaces.restoration_id, rest.id));
					for (const j of junctions) {
						surfaceRestorationMap[j.surface_id] = {
							restorasi: rest.restorasi,
							bahan_restorasi: rest.bahan_restorasi
						};
					}
				}

				// Fetch diagnoses for this tooth (with terminology join)
				const icd10Term = alias(terminologyMaster, 'icd10_term');
				const diagnoses = await db.select({
					id: odontogramDiagnoses.id,
					icd10_id: odontogramDiagnoses.icd10_id,
					is_primary: odontogramDiagnoses.is_primary,
					diagnosis_role: odontogramDiagnoses.diagnosis_role,
					icd10_code: icd10Term.code,
					icd10_display: icd10Term.display
				})
					.from(odontogramDiagnoses)
					.leftJoin(icd10Term, eq(odontogramDiagnoses.icd10_id, icd10Term.id))
					.where(eq(odontogramDiagnoses.tooth_id, tooth.id));

				// Fetch procedures for this tooth (with terminology join)
				const icd9cmTerm = alias(terminologyMaster, 'icd9cm_term');
				const procedures = await db.select({
					id: odontogramProcedures.id,
					icd9cm_id: odontogramProcedures.icd9cm_id,
					status: odontogramProcedures.status,
					performed_at: odontogramProcedures.performed_at,
					performed_by: odontogramProcedures.performed_by,
					icd9cm_code: icd9cmTerm.code,
					icd9cm_display: icd9cmTerm.display
				})
					.from(odontogramProcedures)
					.leftJoin(icd9cmTerm, eq(odontogramProcedures.icd9cm_id, icd9cmTerm.id))
					.where(eq(odontogramProcedures.tooth_id, tooth.id));

				// Flatten into legacy odontogramDetails format for frontend compatibility
				const primaryDiag = diagnoses.find(d => d.is_primary) || diagnoses[0] || null;
				const primaryProc = procedures[0] || null;

				// Build one flat record per surface (or one record if no surfaces)
				if (surfaces.length > 0) {
					for (const surf of surfaces) {
						const restData = surfaceRestorationMap[surf.id] || {};
						odontoDetails.push({
							id: surf.id,
							odontogram_id: odontoId,
							tooth_number: tooth.tooth_number,
							surface: surf.surface,
							keadaan: tooth.keadaan,
							restorasi: restData.restorasi || null,
							bahan_restorasi: restData.bahan_restorasi || null,
							protesa: tooth.protesa,
							bahan_protesa: tooth.bahan_protesa,
							icd10_id: primaryDiag?.icd10_id || null,
							is_primary: primaryDiag?.is_primary || false,
							icd10_code: primaryDiag?.icd10_code || null,
							icd10_display: primaryDiag?.icd10_display || null,
							icd9cm_id: primaryProc?.icd9cm_id || null,
							icd9cm_code: primaryProc?.icd9cm_code || null,
							icd9cm_display: primaryProc?.icd9cm_display || null,
							created_at: tooth.created_at,
							all_diagnoses: diagnoses,
							all_procedures: procedures
						});
					}
				} else {
					// Tooth with no surface-level data — check for restorations without surface linkage
					const firstRest = restorations[0] || null;
					odontoDetails.push({
						id: tooth.id,
						odontogram_id: odontoId,
						tooth_number: tooth.tooth_number,
						surface: '',
						keadaan: tooth.keadaan,
						restorasi: firstRest?.restorasi || null,
						bahan_restorasi: firstRest?.bahan_restorasi || null,
						protesa: tooth.protesa,
						bahan_protesa: tooth.bahan_protesa,
						icd10_id: primaryDiag?.icd10_id || null,
						is_primary: primaryDiag?.is_primary || false,
						icd10_code: primaryDiag?.icd10_code || null,
						icd10_display: primaryDiag?.icd10_display || null,
						icd9cm_id: primaryProc?.icd9cm_id || null,
						icd9cm_code: primaryProc?.icd9cm_code || null,
						icd9cm_display: primaryProc?.icd9cm_display || null,
						created_at: tooth.created_at,
						all_diagnoses: diagnoses,
						all_procedures: procedures
					});
				}
			}
		}

		const history = await db.select().from(statusHistory)
			.where(eq(statusHistory.encounter_id, params.id));

		const clinicalPhotos = await db.select({
			id: documents.id,
			file_name: documents.file_name,
			mime_type: documents.mime_type,
			created_at: documents.created_at
		})
			.from(documents)
			.where(and(
				eq(documents.encounter_id, params.id),
				eq(documents.document_type, 'clinical_photo')
			));

		const prescriptions = await db.select({
			id: encounterPrescriptions.id,
			terminology_id: encounterPrescriptions.terminology_id,
			kfa_code: terminologyMaster.code,
			product_name: terminologyMaster.display,
			dosage_form: encounterPrescriptions.dosage_form,
			dosage: encounterPrescriptions.dosage,
			quantity: encounterPrescriptions.quantity,
			quantity_unit: encounterPrescriptions.quantity_unit,
			instruction: encounterPrescriptions.instruction,
			created_at: encounterPrescriptions.created_at
		})
			.from(encounterPrescriptions)
			.leftJoin(terminologyMaster, eq(encounterPrescriptions.terminology_id, terminologyMaster.id))
			.where(eq(encounterPrescriptions.encounter_id, params.id));

		const educations = await db.select().from(encounterEducation)
			.where(eq(encounterEducation.encounter_id, params.id));

		const soapDiagnoses = await db.select({
			id: encounterDiagnoses.id,
			icd10_id: encounterDiagnoses.icd10_id,
			diagnosis_code: terminologyMaster.code,
			diagnosis_display: terminologyMaster.display,
			is_primary: encounterDiagnoses.is_primary,
			diagnosis_role: encounterDiagnoses.diagnosis_role,
			satusehat_id: encounterDiagnoses.satusehat_id,
			created_at: encounterDiagnoses.created_at
		})
			.from(encounterDiagnoses)
			.leftJoin(terminologyMaster, eq(encounterDiagnoses.icd10_id, terminologyMaster.id))
			.where(eq(encounterDiagnoses.encounter_id, params.id));

		const soapProcedures = await db.select({
			id: encounterProcedures.id,
			icd9cm_id: encounterProcedures.icd9cm_id,
			procedure_code: terminologyMaster.code,
			procedure_display: terminologyMaster.display,
			status: encounterProcedures.status,
			performed_at: encounterProcedures.performed_at,
			performed_by: encounterProcedures.performed_by,
			satusehat_id: encounterProcedures.satusehat_id,
			created_at: encounterProcedures.created_at
		})
			.from(encounterProcedures)
			.leftJoin(terminologyMaster, eq(encounterProcedures.icd9cm_id, terminologyMaster.id))
			.where(eq(encounterProcedures.encounter_id, params.id));

		return json({
			...encounter,
			referrals,
			items: encounter_items_data,
			odontograms,
			odontogramDetails: odontoDetails,
			soap_diagnoses: soapDiagnoses,
			soap_procedures: soapProcedures,
			statusHistory: history,
			clinical_photos: clinicalPhotos,
			prescriptions,
			educations
		});
	} catch (err) {
		console.error("GET /api/encounters error:", err);
		return json({ message: 'Internal Error', error: String(err) }, { status: 500 });
	}
}

// PUT /api/encounters/[id] - update encounter (SOAP data + status)
export async function PUT({ params, request, locals }) {
	try {
		if (!locals.user) {
			return json({ message: 'Unauthorized' }, { status: 401 });
		}

		const [existingEncounter] = await db.select({ doctor_id: encounters.doctor_id })
			.from(encounters)
			.where(eq(encounters.id, params.id))
			.limit(1);

		if (!existingEncounter) {
			return json({ message: 'Encounter not found' }, { status: 404 });
		}

		if (locals.user.role === 'dokter' && existingEncounter.doctor_id !== locals.user.id) {
			return json({ message: 'Anda hanya dapat mengedit encounter milik Anda sendiri.' }, { status: 403 });
		}

		if (locals.user.role === 'suster') {
			const [assigned] = await db.select({ doctor_id: doctorSuster.doctor_id })
				.from(doctorSuster)
				.where(and(
					eq(doctorSuster.suster_id, locals.user.id),
					eq(doctorSuster.doctor_id, existingEncounter.doctor_id)
				))
				.limit(1);

			if (!assigned) {
				return json({ message: 'Anda hanya dapat mengedit encounter dari dokter yang ditugaskan kepada Anda.' }, { status: 403 });
			}
		}

		const body = await request.json();

		if (body.status === 'Discharged' || body.status === 'Completed') {
			let hasEncounterItems = false;
			if (Array.isArray(body.encounter_items)) {
				hasEncounterItems = body.encounter_items.some((item) => Boolean(item && item.item_id));
			} else {
				const existingItems = await db.select({ id: encounterItems.id })
					.from(encounterItems)
					.where(eq(encounterItems.encounter_id, params.id))
					.limit(1);
				hasEncounterItems = existingItems.length > 0;
			}
			if (!hasEncounterItems) {
				return json(
					{ error: 'Minimal 1 Item Tindakan wajib diisi sebelum menyelesaikan encounter.' },
					{ status: 400 }
				);
			}
		}

		const updateData = {};
		if (body.subjective !== undefined) updateData.subjective = body.subjective;
		if (body.objective !== undefined) updateData.objective = body.objective;
		if (body.assessment !== undefined) updateData.assessment = body.assessment;
		if (body.plan !== undefined) updateData.plan = body.plan;
		if (body.resep !== undefined) updateData.resep = body.resep;
		if (body.keterangan !== undefined) updateData.keterangan = body.keterangan;
		if (body.reason_type !== undefined) updateData.reason_type = body.reason_type;
		if (body.form_mode !== undefined) updateData.form_mode = body.form_mode;
		if (body.pregnancy_status !== undefined) updateData.pregnancy_status = body.pregnancy_status;

		// Handle encounter_reason FK update
		if (body.reason_code !== undefined) {
			if (body.reason_code && body.reason_display) {
				updateData.encounter_reason_id = await getOrCreateTerminology(body.reason_code, body.reason_display, 'SNOMED');
			} else {
				updateData.encounter_reason_id = null;
			}
		}

		// Status transition
		if (body.status) {
			updateData.status = body.status;

			// End previous status history
			const statusMap = {
				'In Progress': 'In Progress',
				'Discharged': 'Finished',
				'Completed': 'Finished'
			};

			// End only open status_history entries (end_at IS NULL)
			await db.update(statusHistory)
				.set({ end_at: new Date() })
				.where(and(
					eq(statusHistory.encounter_id, params.id),
					sql`${statusHistory.end_at} IS NULL`
				));

			// Start new status history if applicable
			const historyStatus = statusMap[body.status];
			if (historyStatus) {
				const now = new Date();
				await db.insert(statusHistory).values({
					encounter_id: params.id,
					status: historyStatus,
					start_at: now,
					...(historyStatus === 'Finished' ? { end_at: now } : {})
				});
			}
		}

		// Auto-generate resep string from prescriptions if provided
		if (body.prescriptions && Array.isArray(body.prescriptions)) {
			const resepString = body.prescriptions
				.map((rx, i) => {
					const name = rx.product_name || 'Obat';
					const form = rx.dosage_form ? `(${rx.dosage_form})` : '';
					const dosage = rx.dosage ? ` - ${rx.dosage}` : '';
					const qty = rx.quantity ? `, Qty: ${rx.quantity}` : '';
					const instruction = rx.instruction || rx.notes ? `. ${rx.instruction || rx.notes}` : '';
					return `${i + 1}. ${name} ${form}${dosage}${qty}${instruction}`;
				})
				.join('\n');
			updateData.resep = resepString;
		}

		updateData.updated_at = new Date();

		const [updated] = await db.update(encounters)
			.set(updateData)
			.where(eq(encounters.id, params.id))
			.returning();

		if (!updated) {
			return json({ error: 'Encounter tidak ditemukan' }, { status: 404 });
		}

		// Update patient BP if provided
		if (body.tekanan_darah !== undefined) {
			const [enc] = await db.select({ patient_id: encounters.patient_id })
				.from(encounters)
				.where(eq(encounters.id, params.id))
				.limit(1);

			if (enc?.patient_id) {
				await db.update(patients)
					.set({ tekanan_darah: body.tekanan_darah })
					.where(eq(patients.id, enc.patient_id));
			}
		}

		// Upsert prescriptions (preserving SATUSEHAT Medication & MedicationRequest IDs by terminology_id)
		if (body.prescriptions) {
			const prevPrescriptions = await db.select({
				terminology_id: encounterPrescriptions.terminology_id,
				satusehat_medication_id: encounterPrescriptions.satusehat_medication_id,
				satusehat_id: encounterPrescriptions.satusehat_id,
				satusehat_sent_at: encounterPrescriptions.satusehat_sent_at,
				created_at: encounterPrescriptions.created_at
			})
				.from(encounterPrescriptions)
				.where(eq(encounterPrescriptions.encounter_id, params.id));

			const prevRxByTerm = new Map();
			for (const pr of prevPrescriptions) {
				if (pr.terminology_id && !prevRxByTerm.has(pr.terminology_id)) {
					prevRxByTerm.set(pr.terminology_id, pr);
				}
			}

			await db.delete(encounterPrescriptions).where(eq(encounterPrescriptions.encounter_id, params.id));
			for (const rx of body.prescriptions) {
				const kfaCode = rx.kfa_code;
				const productName = rx.product_name;

				let termId = null;
				if (kfaCode && productName) {
					termId = await getOrCreateTerminology(kfaCode, productName, 'KFA');
				}

				const prev = termId ? prevRxByTerm.get(termId) : null;
				await db.insert(encounterPrescriptions).values({
					encounter_id: params.id,
					terminology_id: termId,
					dosage_form: rx.dosage_form || null,
					dosage: rx.dosage || '',
					quantity: rx.quantity || 1,
					quantity_unit: rx.quantity_unit || null,
					instruction: rx.instruction || rx.notes || '',
					satusehat_medication_id: prev?.satusehat_medication_id || null,
					satusehat_id: prev?.satusehat_id || null,
					satusehat_sent_at: prev?.satusehat_sent_at || null,
					...(prev?.created_at ? { created_at: prev.created_at } : {})
				});
			}
		}

		// Upsert referrals (preserving SATUSEHAT ServiceRequest IDs across replace)
		if (body.referrals) {
			const prevReferrals = await db.select()
				.from(encounterReferrals)
				.where(eq(encounterReferrals.encounter_id, params.id));
			const prevByKey = new Map();
			for (const pr of prevReferrals) {
				const k = `${pr.doctor_code}::${pr.referral_date}`;
				if (!prevByKey.has(k)) prevByKey.set(k, pr);
			}

			await db.delete(encounterReferrals).where(eq(encounterReferrals.encounter_id, params.id));
			for (const r of body.referrals) {
				if (!r.doctor_code || !r.referral_date) continue;
				const prev = prevByKey.get(`${r.doctor_code}::${r.referral_date}`);
				await db.insert(encounterReferrals).values({
					encounter_id: params.id,
					follow_up_type: r.follow_up_type || prev?.follow_up_type || 'control',
					target_doctor_id: r.target_doctor_id || prev?.target_doctor_id || null,
					doctor_code: r.doctor_code,
					referral_date: r.referral_date,
					occurrence_date: r.occurrence_date || prev?.occurrence_date || null,
					patient_instruction: r.patient_instruction ?? prev?.patient_instruction ?? null,
					status: r.status || prev?.status || 'active',
					note: r.note || '',
					satusehat_id: prev?.satusehat_id || null,
					satusehat_sent_at: prev?.satusehat_sent_at || null,
					...(prev?.created_at ? { created_at: prev.created_at } : {})
				});
			}
		}

		// Upsert odontogram (preserving SATUSEHAT Condition & Procedure IDs across replace)
		if (body.odontogram) {
			const prevConditionByIcd10 = new Map();
			const prevProcedureByIcd9 = new Map();
			const existingOdo = await db.select({ id: encounterOdontograms.id })
				.from(encounterOdontograms)
				.where(eq(encounterOdontograms.encounter_id, params.id))
				.limit(1);
			if (existingOdo.length > 0) {
				const prevTeeth = await db.select({ id: odontogramTeeth.id })
					.from(odontogramTeeth)
					.where(eq(odontogramTeeth.odontogram_id, existingOdo[0].id));
				const prevToothIds = prevTeeth.map((t) => t.id);
				if (prevToothIds.length > 0) {
					const prevDiags = await db.select({
						icd10_id: odontogramDiagnoses.icd10_id,
						satusehat_id: odontogramDiagnoses.satusehat_id,
						satusehat_sent_at: odontogramDiagnoses.satusehat_sent_at
					})
						.from(odontogramDiagnoses)
						.where(inArray(odontogramDiagnoses.tooth_id, prevToothIds));
					for (const pd of prevDiags) {
						if (pd.icd10_id && pd.satusehat_id && !prevConditionByIcd10.has(pd.icd10_id)) {
							prevConditionByIcd10.set(pd.icd10_id, {
								satusehat_id: pd.satusehat_id,
								satusehat_sent_at: pd.satusehat_sent_at
							});
						}
					}

					const prevProcs = await db.select({
						icd9cm_id: odontogramProcedures.icd9cm_id,
						status: odontogramProcedures.status,
						performed_at: odontogramProcedures.performed_at,
						performed_by: odontogramProcedures.performed_by,
						satusehat_id: odontogramProcedures.satusehat_id,
						satusehat_sent_at: odontogramProcedures.satusehat_sent_at
					})
						.from(odontogramProcedures)
						.where(inArray(odontogramProcedures.tooth_id, prevToothIds));
					for (const pp of prevProcs) {
						if (pp.icd9cm_id && !prevProcedureByIcd9.has(pp.icd9cm_id)) {
							prevProcedureByIcd9.set(pp.icd9cm_id, pp);
						}
					}
				}
			}

			await db.delete(encounterOdontograms).where(eq(encounterOdontograms.encounter_id, params.id));
			const [odonto] = await db.insert(encounterOdontograms).values({
				encounter_id: params.id,
				dentition_type: body.odontogram.dentition_type || 'Adult',
				occlusi: body.odontogram.occlusi,
				torus_palatinus: body.odontogram.torus_palatinus,
				torus_mandibularis: body.odontogram.torus_mandibularis,
				palatum: body.odontogram.palatum,
				diastema: body.odontogram.diastema || 'Tidak Ada',
				gigi_anomali: body.odontogram.gigi_anomali || 'Tidak Ada'
			}).returning();

			if (body.odontogram.details) {
				for (const d of body.odontogram.details) {
					// Resolve icd10_id from code if only code+display provided (no UUID)
					let icd10Id = d.icd10_id || null;
					if (!icd10Id && d.diagnosis_code && d.diagnosis_display) {
						icd10Id = await getOrCreateTerminology(d.diagnosis_code, d.diagnosis_display, 'ICD-10');
					}

					// Resolve icd9cm_id from code if only code+display provided (no UUID)
					let icd9cmId = d.icd9cm_id || null;
					if (!icd9cmId && d.procedure_code && d.procedure_display) {
						icd9cmId = await getOrCreateTerminology(d.procedure_code, d.procedure_display, 'ICD-9-CM');
					}

					// Insert into odontogramTeeth
					const [tooth] = await db.insert(odontogramTeeth).values({
						odontogram_id: odonto.id,
						tooth_number: d.tooth_number,
						keadaan: d.keadaan || 'Normal',
						protesa: d.protesa || null,
						bahan_protesa: d.bahan_protesa || null
					}).returning();

					// --- SURFACES AND RESTORATIONS ---
					const insertedSurfaces = {}; // map: clinical surface letter -> inserted surface row id
					if (Array.isArray(d.restorations) && d.restorations.length > 0) {
						for (const restData of d.restorations) {
							let restId = null;
							// Only create Restoration if a valid `restorasi` string is selected
							if (restData.restorasi) {
								const [newRest] = await db.insert(odontogramRestorations).values({
									tooth_id: tooth.id,
									restorasi: restData.restorasi,
									bahan_restorasi: restData.bahan_restorasi
								}).returning();
								restId = newRest.id;
							}

							if (Array.isArray(restData.surfaces) && restData.surfaces.length > 0) {
								for (const s of restData.surfaces) {
									if (!s) continue;

									let surfId = insertedSurfaces[s];
									if (!surfId) {
										// Insert the unique geometric surface for this tooth exactly once
										const [surfRow] = await db.insert(odontogramSurfaces).values({
											tooth_id: tooth.id,
											surface: s
										}).returning();
										surfId = surfRow.id;
										insertedSurfaces[s] = surfId;
									}

									// Link via Junction Table
									if (restId) {
										await db.insert(odontogramRestorationSurfaces).values({
											restoration_id: restId,
											surface_id: surfId
										});
									}
								}
							}
						}
					}

					// --- DIAGNOSES ---
					if (Array.isArray(d.diagnoses) && d.diagnoses.length > 0) {
						for (const diag of d.diagnoses) {
							let tempIcd10Id = diag.icd10_id || null;
							if (!tempIcd10Id && diag.diagnosis_code && diag.diagnosis_display) {
								tempIcd10Id = await getOrCreateTerminology(diag.diagnosis_code, diag.diagnosis_display, 'ICD-10');
							}
							if (tempIcd10Id) {
								const prevCond = prevConditionByIcd10.get(tempIcd10Id);
								await db.insert(odontogramDiagnoses).values({
									tooth_id: tooth.id,
									icd10_id: tempIcd10Id,
									is_primary: diag.is_primary || false,
									diagnosis_role: diag.diagnosis_role || null,
									satusehat_id: prevCond?.satusehat_id || null,
									satusehat_sent_at: prevCond?.satusehat_sent_at || null
								});
							}
						}
					} else if (icd10Id) {
						// Legacy fallback
						const prevCond = prevConditionByIcd10.get(icd10Id);
						await db.insert(odontogramDiagnoses).values({
							tooth_id: tooth.id,
							icd10_id: icd10Id,
							is_primary: d.is_primary || false,
							diagnosis_role: d.diagnosis_role || null,
							satusehat_id: prevCond?.satusehat_id || null,
							satusehat_sent_at: prevCond?.satusehat_sent_at || null
						});
					}

					// --- PROCEDURES ---
					if (Array.isArray(d.procedures) && d.procedures.length > 0) {
						for (const proc of d.procedures) {
							let tempIcd9cmId = proc.icd9cm_id || null;
							if (!tempIcd9cmId && proc.procedure_code && proc.procedure_display) {
								tempIcd9cmId = await getOrCreateTerminology(proc.procedure_code, proc.procedure_display, 'ICD-9-CM');
							}
							if (tempIcd9cmId) {
								const prevProc = prevProcedureByIcd9.get(tempIcd9cmId);
								await db.insert(odontogramProcedures).values({
									tooth_id: tooth.id,
									icd9cm_id: tempIcd9cmId,
									status: proc.status || prevProc?.status || 'completed',
									performed_at: proc.performed_at ? new Date(proc.performed_at) : prevProc?.performed_at || null,
									performed_by: proc.performed_by || prevProc?.performed_by || null,
									satusehat_id: prevProc?.satusehat_id || null,
									satusehat_sent_at: prevProc?.satusehat_sent_at || null
								});
							}
						}
					} else if (icd9cmId) {
						// Legacy fallback
						const prevProc = prevProcedureByIcd9.get(icd9cmId);
						await db.insert(odontogramProcedures).values({
							tooth_id: tooth.id,
							icd9cm_id: icd9cmId,
							status: d.procedure_status || prevProc?.status || 'completed',
							satusehat_id: prevProc?.satusehat_id || null,
							satusehat_sent_at: prevProc?.satusehat_sent_at || null
						});
					}
				}
			}
		}

		// Upsert SOAP-mode diagnoses (encounter_diagnoses, preserving SATUSEHAT Condition IDs)
		if (Array.isArray(body.soap_diagnoses)) {
			const prevSoapDiags = await db.select()
				.from(encounterDiagnoses)
				.where(eq(encounterDiagnoses.encounter_id, params.id));
			const prevDiagByIcd10 = new Map(prevSoapDiags.map((d) => [d.icd10_id, d]));
			await db.delete(encounterDiagnoses).where(eq(encounterDiagnoses.encounter_id, params.id));
			const seenIcd10 = new Set();
			for (const diag of body.soap_diagnoses) {
				let tempIcd10Id = diag.icd10_id || null;
				if (!tempIcd10Id && diag.diagnosis_code && diag.diagnosis_display) {
					tempIcd10Id = await getOrCreateTerminology(diag.diagnosis_code, diag.diagnosis_display, 'ICD-10');
				}
				if (tempIcd10Id && !seenIcd10.has(tempIcd10Id)) {
					seenIcd10.add(tempIcd10Id);
					const prev = prevDiagByIcd10.get(tempIcd10Id);
					await db.insert(encounterDiagnoses).values({
						encounter_id: params.id,
						icd10_id: tempIcd10Id,
						is_primary: diag.is_primary || false,
						diagnosis_role: diag.diagnosis_role || null,
						satusehat_id: prev?.satusehat_id || null,
						satusehat_sent_at: prev?.satusehat_sent_at || null,
						...(prev?.created_at ? { created_at: prev.created_at } : {})
					});
				}
			}
		}

		// Upsert SOAP-mode procedures (encounter_procedures, preserving SATUSEHAT Procedure IDs)
		if (Array.isArray(body.soap_procedures)) {
			const prevSoapProcs = await db.select()
				.from(encounterProcedures)
				.where(eq(encounterProcedures.encounter_id, params.id));
			const prevProcByIcd9 = new Map(prevSoapProcs.map((p) => [p.icd9cm_id, p]));
			await db.delete(encounterProcedures).where(eq(encounterProcedures.encounter_id, params.id));
			const seenIcd9 = new Set();
			for (const proc of body.soap_procedures) {
				let tempIcd9cmId = proc.icd9cm_id || null;
				if (!tempIcd9cmId && proc.procedure_code && proc.procedure_display) {
					tempIcd9cmId = await getOrCreateTerminology(proc.procedure_code, proc.procedure_display, 'ICD-9-CM');
				}
				if (tempIcd9cmId && !seenIcd9.has(tempIcd9cmId)) {
					seenIcd9.add(tempIcd9cmId);
					const prev = prevProcByIcd9.get(tempIcd9cmId);
					await db.insert(encounterProcedures).values({
						encounter_id: params.id,
						icd9cm_id: tempIcd9cmId,
						status: proc.status || prev?.status || 'completed',
						performed_at: proc.performed_at ? new Date(proc.performed_at) : prev?.performed_at || null,
						performed_by: proc.performed_by || prev?.performed_by || null,
						satusehat_id: prev?.satusehat_id || null,
						satusehat_sent_at: prev?.satusehat_sent_at || null,
						...(prev?.created_at ? { created_at: prev.created_at } : {})
					});
				}
			}
		}

		// Upsert encounter items (deduplicate by item_id to respect unique constraint)
		if (body.encounter_items) {
			await db.delete(encounterItems).where(eq(encounterItems.encounter_id, params.id));

			// Merge duplicates: same item_id → sum quantities, keep price_at_time from first occurrence
			const mergedItems = new Map();
			for (const item of body.encounter_items) {
				if (!item || !item.item_id) continue;
				const key = item.item_id;
				const qty = item.quantity || 1;
				const price = parseInt(item.price_at_time || 0);
				if (mergedItems.has(key)) {
					const existing = mergedItems.get(key);
					existing.quantity += qty;
					existing.subtotal = existing.quantity * existing.price_at_time;
				} else {
					mergedItems.set(key, {
						item_id: key,
						quantity: qty,
						price_at_time: price,
						subtotal: qty * price
					});
				}
			}

			for (const item of mergedItems.values()) {
				await db.insert(encounterItems).values({
					encounter_id: params.id,
					item_id: item.item_id,
					quantity: item.quantity,
					price_at_time: item.price_at_time,
					subtotal: item.subtotal
				});
			}
		}

		// Upsert encounter_education (preserving SATUSEHAT IDs)
		if (Array.isArray(body.educations)) {
			const prevEdus = await db.select()
				.from(encounterEducation)
				.where(eq(encounterEducation.encounter_id, params.id));
			const prevEduByKey = new Map(prevEdus.map((e) => [e.education_key, e]));

			await db.delete(encounterEducation).where(eq(encounterEducation.encounter_id, params.id));
			for (const eduKey of body.educations) {
				if (!eduKey) continue;
				const prev = prevEduByKey.get(eduKey);
				await db.insert(encounterEducation).values({
					encounter_id: params.id,
					education_key: eduKey,
					satusehat_id: prev?.satusehat_id || null,
					satusehat_sent_at: prev?.satusehat_sent_at || null,
					...(prev?.created_at ? { created_at: prev.created_at } : {})
				}).onConflictDoNothing();
			}
		}

		// Emit real-time events
		const userId = locals?.user?.id;
		const encounterId = params.id;

		// Always notify encounter room of general update
		emitEncounterEvent('encounter_updated', encounterId, { encounter: updated }, userId);

		if (body.status) {
			emitEncounterEvent('status_changed', encounterId, { status: body.status }, userId);
			emitQueueEvent('queue_updated', { id: encounterId, status: body.status }, userId);
		}

		if (body.subjective !== undefined || body.objective !== undefined || body.assessment !== undefined || body.plan !== undefined) {
			emitEncounterEvent('soap_updated', encounterId, {
				subjective: updated?.subjective || '',
				objective: updated?.objective || '',
				assessment: updated?.assessment || '',
				plan: updated?.plan || ''
			}, userId);
		}

		if (body.prescriptions) {
			emitEncounterEvent('prescription_updated', encounterId, { prescriptions: body.prescriptions }, userId);
		}

		if (body.odontogram) {
			emitEncounterEvent('odontogram_updated', encounterId, { odontogram: body.odontogram }, userId);
		}

		if (body.encounter_items) {
			emitEncounterEvent('item_updated', encounterId, { items: body.encounter_items }, userId);
		}

		// Sync Conditions (Chief Complaint, Diagnoses) & Encounter updates to SATUSEHAT
		if (updated?.send_to_satusehat) {
			try {
				if (!updated.satusehat_encounter_id) {
					await syncEncounterToSatusehat(encounterId);
				}
				if (body.subjective !== undefined || body.reason_code !== undefined || body.encounter_reason_code !== undefined) {
					await syncEncounterChiefComplaintCondition(encounterId);
				}
				if (body.odontogram || body.soap_diagnoses) {
					await syncEncounterDiagnosisConditions(encounterId);
				}
				if (body.status || body.odontogram || body.soap_diagnoses || body.reason_code !== undefined || body.encounter_reason_code !== undefined) {
					await syncEncounterToSatusehat(encounterId);
				}
				if (body.prescriptions || body.status || body.odontogram || body.soap_diagnoses) {
					await syncEncounterPrescriptionsToSatusehat(encounterId);
				}
				if (body.odontogram || body.status === 'Completed' || body.status === 'Discharged') {
					await syncEncounterOdontogramObservations(encounterId);
				}
				if (body.odontogram || body.soap_procedures || body.status === 'Completed' || body.status === 'Discharged') {
					await syncEncounterProceduresToSatusehat(encounterId);
				}
				if (body.educations || body.status === 'Completed' || body.status === 'Discharged') {
					await syncEncounterEducationToSatusehat(encounterId);
				}
				if (body.referrals || body.status === 'Completed' || body.status === 'Discharged') {
					await syncEncounterReferralsToSatusehat(encounterId);
				}
			} catch (satusehatErr) {
				console.error(`SATUSEHAT Encounter/Condition PUT sync error (${encounterId}):`, satusehatErr);
			}
		}

		return json({ encounter: updated });
	} catch (err) {
		console.error("PUT /api/encounters/[id] error:", err);
		return json({ error: err?.message || 'Gagal menyimpan data encounter' }, { status: 500 });
	}
}

// DELETE /api/encounters/[id] - hard delete encounter record if not yet treated by doctor
export async function DELETE({ params, locals }) {
	try {
		const [encounter] = await db.select({
			id: encounters.id,
			status: encounters.status
		})
			.from(encounters)
			.where(eq(encounters.id, params.id))
			.limit(1);

		if (!encounter) {
			return json({ message: 'Encounter not found' }, { status: 404 });
		}

		// Only allow deleting if doctor hasn't started treatment (Planned or Arrived)
		const deletableStatuses = ['Planned', 'Arrived'];
		if (!deletableStatuses.includes(encounter.status)) {
			return json({
				message: `Tidak dapat menghapus antrian yang sudah atau sedang diproses oleh dokter (Status: ${encounter.status})`
			}, { status: 400 });
		}

		// Hard delete the encounter record from the database
		await db.delete(encounters).where(eq(encounters.id, params.id));

		const userId = locals?.user?.id;
		emitEncounterEvent('status_changed', params.id, { status: 'Deleted' }, userId);
		emitQueueEvent('queue_cancelled', { id: params.id }, userId);

		return json({ success: true, message: 'Antrian dan rekam encounter berhasil dihapus dari database' });
	} catch (err) {
		console.error("DELETE /api/encounters/[id] error:", err);
		return json({ message: 'Internal Server Error', error: String(err) }, { status: 500 });
	}
}


