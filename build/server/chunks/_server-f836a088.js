import { j as json } from './index-d7f43214.js';
import { d as db, p as patients, g as patientDiseaseHistory, t as terminologyMaster, h as patientAllergy, i as patientMedication, j as documents } from './index3-3f721501.js';
import { eq } from 'drizzle-orm';
import { b as generatePatientProfilePdf } from './pdfGenerator-5a7fe18f.js';
import fs from 'fs';
import path from 'path';
import { b as emitPatientEvent } from './realtimeService-1524a541.js';
import { g as getOrCreateTerminology } from './terminology-cdf69725.js';
import { b as ALLERGY_CATEGORIES } from './constants-fac545e2.js';
import { v as validateNIK } from './validators-e94e54bf.js';
import { s as syncPatientAllergiesToSatusehat, e as syncPatientMedicationsToSatusehat } from './satusehat-695217e7.js';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/pg-core';
import 'puppeteer';
import './realtimeEventBus-093e17ac.js';
import './shared-server-b7e48788.js';

const VALID_ALLERGY_CATEGORIES = new Set(ALLERGY_CATEGORIES.map((c) => c.code));
async function GET({ params }) {
  const { id } = params;
  try {
    const [patient] = await db.select().from(patients).where(eq(patients.id, id)).limit(1);
    if (!patient) {
      return json({ error: "Patient not found" }, { status: 404 });
    }
    const diseases = await db.select({
      id: patientDiseaseHistory.id,
      type: patientDiseaseHistory.type,
      description: patientDiseaseHistory.description,
      code: terminologyMaster.code,
      display: terminologyMaster.display,
      system: terminologyMaster.system
    }).from(patientDiseaseHistory).leftJoin(terminologyMaster, eq(patientDiseaseHistory.terminology_id, terminologyMaster.id)).where(eq(patientDiseaseHistory.patient_id, id));
    const allergies = await db.select({
      id: patientAllergy.id,
      category: patientAllergy.category,
      reaction_code: patientAllergy.reaction,
      reaction_display: patientAllergy.reaction_display,
      substance_code: terminologyMaster.code,
      substance_display: terminologyMaster.display
    }).from(patientAllergy).leftJoin(terminologyMaster, eq(patientAllergy.substance_id, terminologyMaster.id)).where(eq(patientAllergy.patient_id, id));
    const medications = await db.select({
      id: patientMedication.id,
      dosage_form: patientMedication.dosage_form,
      dosage: patientMedication.dosage,
      note: patientMedication.note,
      kfa_code: terminologyMaster.code,
      product_name: terminologyMaster.display
    }).from(patientMedication).leftJoin(terminologyMaster, eq(patientMedication.terminology_id, terminologyMaster.id)).where(eq(patientMedication.patient_id, id));
    return json({
      patient,
      diseases,
      allergies,
      medications
    });
  } catch (error) {
    console.error("Failed to fetch patient detail");
    return json({ error: "Failed to fetch patient detail" }, { status: 500 });
  }
}
async function PUT({ params, request, locals }) {
  const { id } = params;
  const body = await request.json();
  const nik = String(body.nik || "").trim();
  if (nik && !validateNIK(nik))
    return json({ error: "NIK harus 16 digit" }, { status: 400 });
  try {
    if (Array.isArray(body.allergies)) {
      for (const a of body.allergies) {
        if ((a.substance_code || a.substance_display) && !VALID_ALLERGY_CATEGORIES.has(a.category)) {
          return json({ error: "Kategori alergi wajib dipilih (Food, Medication, Environment, atau Biologic)" }, { status: 400 });
        }
      }
    }
    const [existingPatient] = await db.select().from(patients).where(eq(patients.id, id)).limit(1);
    if (!existingPatient) {
      return json({ error: "Patient not found" }, { status: 404 });
    }
    const nikChanged = nik !== String(existingPatient.nik || "").trim();
    const [patient] = await db.update(patients).set({
      nik: nik || null,
      ...nikChanged ? { ihs_number: null, ihs_lookup_status: null, ihs_checked_at: null } : {},
      nama_lengkap: body.nama_lengkap,
      birth_date: body.birth_date,
      birthplace: body.birthplace,
      gender: body.gender,
      nomor_kk: body.nomor_kk,
      address: body.address,
      province: body.province,
      city: body.city,
      district: body.district,
      village: body.village,
      rt: body.rt,
      rw: body.rw,
      handphone: body.handphone,
      email: body.email,
      marital_status: body.marital_status || null,
      citizenship: body.citizenship || "WNI",
      blood_type: body.blood_type,
      rhesus: body.rhesus || null,
      pregnancy_status: body.pregnancy_status || false,
      tekanan_darah: body.tekanan_darah || null,
      updated_at: /* @__PURE__ */ new Date()
    }).where(eq(patients.id, id)).returning();
    await db.delete(patientDiseaseHistory).where(eq(patientDiseaseHistory.patient_id, id));
    if (body.disease_history && Array.isArray(body.disease_history)) {
      for (const h of body.disease_history) {
        if (!h.code || !h.display)
          continue;
        const termId = await getOrCreateTerminology(h.code, h.display, h.system || "SNOMED");
        await db.insert(patientDiseaseHistory).values({
          patient_id: id,
          type: h.type || "personal",
          terminology_id: termId,
          description: h.description || null
        });
      }
    }
    const existingAllergies = await db.select({
      substance_id: patientAllergy.substance_id,
      satusehat_id: patientAllergy.satusehat_id,
      satusehat_sent_at: patientAllergy.satusehat_sent_at,
      category: patientAllergy.category,
      reaction: patientAllergy.reaction,
      reaction_display: patientAllergy.reaction_display,
      created_at: patientAllergy.created_at
    }).from(patientAllergy).where(eq(patientAllergy.patient_id, id));
    const existingBySubstance = /* @__PURE__ */ new Map();
    for (const row of existingAllergies) {
      if (row.substance_id)
        existingBySubstance.set(row.substance_id, row);
    }
    await db.delete(patientAllergy).where(eq(patientAllergy.patient_id, id));
    const allergyIdsToSync = [];
    if (body.allergies && Array.isArray(body.allergies)) {
      for (const a of body.allergies) {
        if (!a.substance_code || !a.substance_display)
          continue;
        const substanceId = await getOrCreateTerminology(a.substance_code, a.substance_display, "SNOMED");
        const prev = existingBySubstance.get(substanceId);
        const reactionCode = a.reaction_code || null;
        const reactionDisplay = a.reaction_display || null;
        const [inserted] = await db.insert(patientAllergy).values({
          patient_id: id,
          substance_id: substanceId,
          category: a.category,
          reaction: reactionCode,
          reaction_display: reactionDisplay,
          recorded_by: locals?.user?.id || null,
          satusehat_id: prev?.satusehat_id || null,
          satusehat_sent_at: prev?.satusehat_sent_at || null,
          ...prev?.created_at ? { created_at: prev.created_at } : {}
        }).returning({ id: patientAllergy.id });
        const isChanged = !prev || !prev.satusehat_id || prev.category !== a.category || (prev.reaction || null) !== reactionCode || (prev.reaction_display || null) !== reactionDisplay;
        if (inserted?.id && isChanged) {
          allergyIdsToSync.push(inserted.id);
        }
      }
    }
    if (allergyIdsToSync.length > 0) {
      await syncPatientAllergiesToSatusehat({
        patientId: id,
        allergyIds: allergyIdsToSync
      });
    }
    const existingMeds = await db.select({
      terminology_id: patientMedication.terminology_id,
      encounter_id: patientMedication.encounter_id,
      clinical_status: patientMedication.clinical_status,
      satusehat_medication_id: patientMedication.satusehat_medication_id,
      satusehat_id: patientMedication.satusehat_id,
      satusehat_sent_at: patientMedication.satusehat_sent_at,
      dosage: patientMedication.dosage,
      note: patientMedication.note,
      created_at: patientMedication.created_at
    }).from(patientMedication).where(eq(patientMedication.patient_id, id));
    const existingMedByTerm = /* @__PURE__ */ new Map();
    for (const row of existingMeds) {
      if (row.terminology_id && !existingMedByTerm.has(row.terminology_id)) {
        existingMedByTerm.set(row.terminology_id, row);
      }
    }
    await db.delete(patientMedication).where(eq(patientMedication.patient_id, id));
    const medIdsToSync = [];
    if (body.medications && Array.isArray(body.medications)) {
      for (const m of body.medications) {
        const kfaCode = m.kfa_code || m.code || null;
        const productName = m.product_name || m.display || null;
        const dosageForm = m.dosage_form || null;
        let termId = null;
        if (kfaCode && productName) {
          termId = await getOrCreateTerminology(kfaCode, productName, "KFA");
        }
        const prev = termId ? existingMedByTerm.get(termId) : null;
        const dosageVal = m.dosage || null;
        const noteVal = m.note || null;
        const clinicalStatus = m.clinical_status || prev?.clinical_status || "active";
        const [inserted] = await db.insert(patientMedication).values({
          patient_id: id,
          encounter_id: prev?.encounter_id || null,
          terminology_id: termId,
          dosage_form: dosageForm,
          dosage: dosageVal,
          note: noteVal,
          clinical_status: clinicalStatus,
          satusehat_medication_id: prev?.satusehat_medication_id || null,
          satusehat_id: prev?.satusehat_id || null,
          satusehat_sent_at: prev?.satusehat_sent_at || null,
          ...prev?.created_at ? { created_at: prev.created_at } : {}
        }).returning({ id: patientMedication.id });
        const isChanged = !prev || !prev.satusehat_id || (prev.dosage || null) !== dosageVal || (prev.note || null) !== noteVal || (prev.clinical_status || "active") !== clinicalStatus;
        if (inserted?.id && termId && isChanged) {
          medIdsToSync.push(inserted.id);
        }
      }
    }
    if (medIdsToSync.length > 0) {
      await syncPatientMedicationsToSatusehat({
        patientId: id,
        medicationIds: medIdsToSync
      });
    }
    try {
      const pdfAllergies = (body.allergies || []).filter((a) => a.substance_display).map((a) => ({
        substance: a.substance_display,
        reaction_display: a.reaction_display || a.reaction_code || null
      }));
      const pdfDiseases = (body.disease_history || []).filter((d) => d.display).map((d) => ({
        type: d.type || "personal",
        disease: d.display,
        code: d.code || null
      }));
      const pdfMedications = (body.medications || []).filter((m) => m.product_name || m.display).map((m) => ({
        medication: m.product_name || m.display,
        dosage_form: m.dosage_form || null,
        dosage: m.dosage || null,
        note: m.note || null
      }));
      const pdfBuffer = await generatePatientProfilePdf({
        patient,
        allergies: pdfAllergies,
        diseases: pdfDiseases,
        medications: pdfMedications
      });
      const uploadDir = path.resolve("data", "uploads", "patients", id);
      fs.mkdirSync(uploadDir, { recursive: true });
      const fileName = `patient-profile-${id}.pdf`;
      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, pdfBuffer);
      let docId = patient.profile_document_id;
      if (docId) {
        await db.update(documents).set({
          file_size: pdfBuffer.length,
          created_at: /* @__PURE__ */ new Date()
        }).where(eq(documents.id, docId));
      } else {
        const [doc] = await db.insert(documents).values({
          patient_id: id,
          document_type: "patient_profile",
          file_name: fileName,
          file_path: filePath,
          mime_type: "application/pdf",
          file_size: pdfBuffer.length,
          uploaded_by: locals?.user?.id || null
        }).returning();
        docId = doc.id;
        await db.update(patients).set({ profile_document_id: docId }).where(eq(patients.id, id));
      }
    } catch (pdfErr) {
      console.error("[PDF] Failed to regenerate patient profile PDF in PUT:", pdfErr);
    }
    emitPatientEvent("patient_updated", id, { patient }, locals?.user?.id);
    return json({ success: true, patient });
  } catch (error) {
    console.error("Failed to update patient");
    return json({ error: "Failed to update patient" }, { status: 500 });
  }
}

export { GET, PUT };
<<<<<<<< HEAD:build/server/chunks/_server-42fa746c.js
//# sourceMappingURL=_server-42fa746c.js.map
========
//# sourceMappingURL=_server-f836a088.js.map
>>>>>>>> a993ea6 (Finish SATUSEHAT Integration):build/server/chunks/_server-f836a088.js
