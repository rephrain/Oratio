import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db/index.js';
import * as schema from '$lib/server/db/schema.js';
import { eq, asc, desc, sql, and, inArray, or } from 'drizzle-orm';
import { ADMIN_TABLES, ALLERGY_REACTIONS } from '$lib/utils/constants.js';
import { generatePatientId } from '$lib/utils/formatters.js';
import { syncPatientAllergiesToSatusehat } from '$lib/server/satusehat.js';

const schemaMap = {
	users: schema.users,
	shifts: schema.shifts,
	patients: schema.patients,
	patientDiseaseHistory: schema.patientDiseaseHistory,
	patientAllergy: schema.patientAllergy,
	patientMedication: schema.patientMedication,
	terminologyMaster: schema.terminologyMaster,
	documents: schema.documents,
	encounters: schema.encounters,
	statusHistory: schema.statusHistory,
	encounterOdontograms: schema.encounterOdontograms,
	odontogramTeeth: schema.odontogramTeeth,
	odontogramSurfaces: schema.odontogramSurfaces,
	odontogramRestorations: schema.odontogramRestorations,
	odontogramRestorationSurfaces: schema.odontogramRestorationSurfaces,
	odontogramDiagnoses: schema.odontogramDiagnoses,
	odontogramProcedures: schema.odontogramProcedures,
	encounterPrescriptions: schema.encounterPrescriptions,
	encounterReferrals: schema.encounterReferrals,
	items: schema.items,
	doctorItems: schema.doctorItems,
	encounterItems: schema.encounterItems,
	payments: schema.payments,
	doctorSuster: schema.doctorSuster,
	locations: schema.locations
};

// Fields that should never be sent to the DB from client
const AUTO_MANAGED_FIELDS = ['created_at', 'updated_at'];

/**
 * Clean body data before insert/update:
 * - Remove auto-managed timestamp fields
 * - Convert empty strings to null for optional fields
 * - Remove undefined values
 */
function cleanBody(body, tableConfig) {
	const cleaned = {};
	const fields = tableConfig.fields || [];
	const fieldMap = {};
	for (const f of fields) fieldMap[f.key] = f;

	for (const [key, value] of Object.entries(body)) {
		// Skip auto-managed fields
		if (AUTO_MANAGED_FIELDS.includes(key)) continue;

		// Skip undefined
		if (value === undefined) continue;

		const fieldDef = fieldMap[key];

		// Convert empty strings to null for optional fields
		if (value === '' && fieldDef && !fieldDef.required) {
			cleaned[key] = null;
			continue;
		}

		// Handle boolean coercion
		if (fieldDef?.type === 'boolean') {
			cleaned[key] = value === true || value === 'true';
			continue;
		}

		// Handle number coercion
		if (fieldDef?.type === 'number' && value !== null && value !== '') {
			cleaned[key] = Number(value);
			continue;
		}

		// Handle select options mapping
		if (fieldDef?.type === 'select' && fieldDef.options?.length > 0) {
			const firstOpt = fieldDef.options[0];
			if (typeof firstOpt === 'object') {
				if (typeof firstOpt.value === 'number') {
					cleaned[key] = value === '' || value === null ? null : parseInt(value, 10);
					continue;
				} else if (typeof value === 'string') {
					// Map string label or value to actual value
					const matched = fieldDef.options.find(o =>
						o.label?.toLowerCase() === value.toLowerCase() ||
						o.value?.toLowerCase() === value.toLowerCase()
					);
					if (matched) {
						cleaned[key] = matched.value;
						continue;
					}
				}
			} else if (typeof firstOpt === 'string' && typeof value === 'string') {
				// Map string to string ignoring case
				const matched = fieldDef.options.find(o => String(o).toLowerCase() === value.toLowerCase());
				if (matched) {
					cleaned[key] = matched;
					continue;
				}
			}
		}

		cleaned[key] = value;
	}

	if (tableConfig.schema === 'patientAllergy' && cleaned.reaction && !cleaned.reaction_display) {
		const matchedReaction = ALLERGY_REACTIONS.find((r) => r.code === String(cleaned.reaction));
		if (matchedReaction) {
			cleaned.reaction_display = matchedReaction.display;
		}
	}

	return cleaned;
}

// GET /api/admin/[table]
export async function GET({ params, url }) {
	const tableConfig = ADMIN_TABLES[params.table];
	if (!tableConfig) {
		return json({ error: 'Invalid table' }, { status: 400 });
	}

	const table = schemaMap[tableConfig.schema];
	if (!table) {
		return json({ error: 'Table not found' }, { status: 400 });
	}

	const page = parseInt(url.searchParams.get('page') || '1');
	const limit = parseInt(url.searchParams.get('limit') || '50');
	const offset = (page - 1) * limit;
	const all = url.searchParams.get('all') === 'true';
	const searchTerm = (url.searchParams.get('q') || '').trim();
	const sortKey = (url.searchParams.get('sort') || '').trim();
	const sortDir = url.searchParams.get('dir') === 'desc' ? 'desc' : 'asc';

	// Build mapping of field keys to definitions
	const fieldMap = {};
	if (tableConfig.fields) {
		for (const f of tableConfig.fields) {
			fieldMap[f.key] = f;
		}
	}

	// Build filters from remaining searchParams
	const filters = [];
	const skipParams = ['page', 'limit', 'offset', 'all', 'q', 'sort', 'dir'];
	if (params.table === 'items') {
		skipParams.push('doctor_id');
	}

	// Filter items by doctor_id via doctor_items junction table
	const doctorIdParam = url.searchParams.get('doctor_id');
	if (params.table === 'items' && doctorIdParam) {
		const assignedItemRows = await db
			.select({ item_id: schema.doctorItems.item_id })
			.from(schema.doctorItems)
			.where(eq(schema.doctorItems.doctor_id, doctorIdParam));

		const assignedItemIds = assignedItemRows.map((r) => r.item_id);
		if (assignedItemIds.length > 0) {
			filters.push(inArray(table.id, assignedItemIds));
		} else {
			filters.push(sql`1=0`);
		}
	}
	const processedKeys = new Set();
	url.searchParams.forEach((val, key) => {
		if (!skipParams.includes(key) && table[key] && !processedKeys.has(key)) {
			processedKeys.add(key);
			const vals = url.searchParams.getAll(key);
			let combinedVals = vals;
			// If passed as a comma-separated string in a single param
			if (vals.length === 1 && typeof vals[0] === 'string' && vals[0].includes(',')) {
				combinedVals = vals[0].split(',').map(v => v.trim());
			}

			const fieldDef = fieldMap[key];

			if (combinedVals.length > 1) {
				filters.push(inArray(table[key], combinedVals));
			} else {
				let coercedVal = combinedVals[0];
				// Simple coercion for boolean and numbers in filters
				if (fieldDef?.type === 'boolean') {
					coercedVal = coercedVal === 'true';
				} else if (fieldDef?.type === 'number') {
					coercedVal = Number(coercedVal);
				}
				filters.push(eq(table[key], coercedVal));
			}
		}
	});

	if (searchTerm) {
		const configFieldKeys = (tableConfig.fields || [])
			.filter((field) => field.type !== 'password' && field.type !== 'm2m')
			.map((field) => field.key);
		const candidateKeys = new Set(configFieldKeys);
		if (table.id) candidateKeys.add('id');
		const searchableKeys = [...candidateKeys].filter((k) => table[k]);

		const searchPattern = `%${searchTerm}%`;
		const searchFilters = searchableKeys.map((key) =>
			sql`CAST(${table[key]} AS TEXT) ILIKE ${searchPattern}`
		);

		if (searchFilters.length > 0) {
			filters.push(or(...searchFilters));
		}
	}

	const query = db.select().from(table);

	if (sortKey && table[sortKey]) {
		query.orderBy(sortDir === 'desc' ? desc(table[sortKey]) : asc(table[sortKey]));
	} else if (table.created_at) {
		query.orderBy(desc(table.created_at));
	}

	if (!all) {
		query.limit(limit).offset(offset);
	}

	if (filters.length > 0) {
		query.where(and(...filters));
	}

	const data = await query;

	// Attach synthetic 'id' for composite PK tables
	if (tableConfig.compositePK && data.length > 0) {
		const pkKeys = tableConfig.pkKeys || ['dokter_id', 'suster_id'];
		for (const row of data) {
			row.id = pkKeys.map(k => row[k]).join(':');
		}
	}

	// Fetch M2M values for each row if needed
	const m2mFields = tableConfig.fields?.filter(f => f.type === 'm2m') || [];
	if (m2mFields.length > 0 && data.length > 0) {
		for (const field of m2mFields) {
			const junctionTable = schemaMap[field.m2mSchema];
			if (junctionTable) {
				const ids = data.map(row => row.id);
				const associations = await db.select()
					.from(junctionTable)
					.where(sql`${junctionTable[field.m2mLocalKey]} IN ${ids}`);

				// Group associations by local ID
				const grouped = {};
				for (const assoc of associations) {
					const localId = assoc[field.m2mLocalKey];
					if (!grouped[localId]) grouped[localId] = [];
					grouped[localId].push(assoc[field.m2mForeignKey]);
				}

				// Attach to rows
				for (const row of data) {
					row[field.key] = grouped[row.id] || [];
				}
			}
		}
	}

	const countQuery = db.select({ count: sql`count(*)` }).from(table);
	if (filters.length > 0) {
		countQuery.where(and(...filters));
	}
	const [{ count }] = await countQuery;

	return json({ data, total: Number(count), page, limit, table: tableConfig.label });
}

// POST /api/admin/[table]
export async function POST({ params, request }) {
	const tableConfig = ADMIN_TABLES[params.table];
	if (!tableConfig) {
		return json({ error: 'Invalid table' }, { status: 400 });
	}

	const table = schemaMap[tableConfig.schema];
	let body = await request.json();

	// Hash password for users table
	if (params.table === 'users') {
		if (body.password) {
			const { hashPasswordAsync } = await import('$lib/server/auth.js');
			body.password_hash = await hashPasswordAsync(body.password);
		}
		delete body.password;
	}

	// Clean data
	const mainBody = cleanBody(body, tableConfig);

	// Check composite PK duplicate
	if (tableConfig.compositePK) {
		const pkKeys = tableConfig.pkKeys || ['dokter_id', 'suster_id'];
		const conds = pkKeys.map(k => mainBody[k] ? eq(table[k], mainBody[k]) : null).filter(Boolean);
		if (conds.length === pkKeys.length) {
			const existing = await db.select().from(table).where(and(...conds)).limit(1);
			if (existing.length > 0) {
				return json({ error: 'Penugasan / pemetaan ini sudah ada (duplicate entry).' }, { status: 400 });
			}
		}
	}

	try {
		const m2mResults = await db.transaction(async (tx) => {
			if (params.table === 'patients' && !mainBody.id) {
				const lastPatient = await tx.select({ id: table.id }).from(table).orderBy(desc(table.id)).limit(1);
				const lastId = lastPatient.length > 0 ? lastPatient[0].id : null;
				mainBody.id = generatePatientId(lastId);
			}
			if (params.table === 'locations' && !mainBody.id) {
				delete mainBody.id;
			}

			const [record] = await tx.insert(table).values(mainBody).returning();
			if (tableConfig.compositePK && record) {
				const pkKeys = tableConfig.pkKeys || ['dokter_id', 'suster_id'];
				record.id = pkKeys.map(k => record[k]).join(':');
			}

			// Handle Many-to-Many synchronization
			for (const field of tableConfig.fields || []) {
				if (field.type === 'm2m' && body[field.key] && Array.isArray(body[field.key])) {
					const junctionTable = schemaMap[field.m2mSchema];
					if (junctionTable) {
						const inserts = body[field.key].map(id => ({
							[field.m2mLocalKey]: record.id,
							[field.m2mForeignKey]: id
						}));
						if (inserts.length > 0) {
							await tx.insert(junctionTable).values(inserts);
						}
					}
				}
			}
			return record;
		});
		if (params.table === 'patient-allergy' && m2mResults?.id && m2mResults?.patient_id) {
			await syncPatientAllergiesToSatusehat({
				patientId: m2mResults.patient_id,
				allergyIds: [m2mResults.id]
			});
		}
		return json({ record: m2mResults }, { status: 201 });
	} catch (error) {
		console.error(`Admin POST error for ${params.table}:`, error);
		return json(
			{
				error: error.code === '23505' ? 'Record / assignment ini sudah ada di database.' : error.message,
				cause: error.cause ?? null,
				code: error.code ?? null,
			},
			{ status: 400 }
		);
	}
}

// PUT /api/admin/[table]
export async function PUT({ params, request }) {
	const tableConfig = ADMIN_TABLES[params.table];
	if (!tableConfig) {
		return json({ error: 'Invalid table' }, { status: 400 });
	}

	const table = schemaMap[tableConfig.schema];
	let body = await request.json();
	const { id, ...restData } = body;

	if (!id) {
		return json({ error: 'ID required' }, { status: 400 });
	}

	// Hash password for users table
	if (params.table === 'users') {
		if (restData.password) {
			const { hashPasswordAsync } = await import('$lib/server/auth.js');
			restData.password_hash = await hashPasswordAsync(restData.password);
		}
		delete restData.password;
	}

	// Clean data
	const updateData = cleanBody(restData, tableConfig);

	try {
		const result = await db.transaction(async (tx) => {
			let record;
			if (tableConfig.compositePK) {
				const pkKeys = tableConfig.pkKeys || ['dokter_id', 'suster_id'];
				const parts = String(id).split(':');
				const whereConds = pkKeys.map((k, idx) => eq(table[k], parts[idx] || updateData[k]));
				[record] = await tx.update(table).set(updateData).where(and(...whereConds)).returning();
				if (record) record.id = pkKeys.map(k => record[k]).join(':');
			} else {
				const pkCol = table.id;
				[record] = await tx.update(table).set(updateData).where(eq(pkCol, id)).returning();
			}

			// Handle Many-to-Many synchronization
			for (const field of tableConfig.fields || []) {
				if (field.type === 'm2m' && restData[field.key] && Array.isArray(restData[field.key])) {
					const junctionTable = schemaMap[field.m2mSchema];
					if (junctionTable) {
						// 1. Delete all existing links for this record
						await tx.delete(junctionTable).where(eq(junctionTable[field.m2mLocalKey], id));

						// 2. Insert new links
						const inserts = restData[field.key].map(foreignId => ({
							[field.m2mLocalKey]: id,
							[field.m2mForeignKey]: foreignId
						}));
						if (inserts.length > 0) {
							await tx.insert(junctionTable).values(inserts);
						}
					}
				}
			}
			return record;
		});
		if (params.table === 'patient-allergy' && result?.id && result?.patient_id) {
			await syncPatientAllergiesToSatusehat({
				patientId: result.patient_id,
				allergyIds: [result.id]
			});
		}
		return json({ record: result });
	} catch (error) {
		console.error(`Admin PUT error for ${params.table}:`, error);
		return json(
			{
				error: error.message,
				cause: error.cause ?? null,
				code: error.code ?? null,
			},
			{ status: 400 }
		);
	}
}

// DELETE /api/admin/[table]
export async function DELETE({ params, url }) {
	const tableConfig = ADMIN_TABLES[params.table];
	if (!tableConfig) {
		return json({ error: 'Invalid table' }, { status: 400 });
	}

	const table = schemaMap[tableConfig.schema];
	const id = url.searchParams.get('id');
	const all = url.searchParams.get('all') === 'true';

	if (!id && !all) {
		return json({ error: 'ID or all=true required' }, { status: 400 });
	}

	try {
		if (all) {
			await db.delete(table);
			return json({ success: true, count: 'all' });
		} else if (tableConfig.compositePK) {
			const pkKeys = tableConfig.pkKeys || ['dokter_id', 'suster_id'];
			let parts = String(id).split(':');
			if (parts.length < pkKeys.length) {
				parts = pkKeys.map(k => url.searchParams.get(k) || '');
			}
			const whereConds = pkKeys.map((k, idx) => eq(table[k], parts[idx]));
			await db.delete(table).where(and(...whereConds));
			return json({ success: true });
		} else {
			const pkCol = table.id;
			await db.delete(table).where(eq(pkCol, id));
			return json({ success: true });
		}
	} catch (error) {
		console.error(`Admin DELETE error for ${params.table}:`, error);
		return json(
			{
				error: error.message,
				cause: error.cause ?? null,
				code: error.code ?? null,
			},
			{ status: 400 }
		);
	}
}
