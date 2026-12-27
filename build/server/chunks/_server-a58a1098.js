import { j as json } from './index-d7f43214.js';
import { e as encounters, d as db, I as doctorSuster, u as users, p as patients, t as terminologyMaster, D as documents, a as statusHistory } from './index3-efc7db37.js';
import { sql, eq, inArray, and, desc } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import { g as getOrCreateTerminology } from './terminology-59a78cde.js';
import { b as emitPatientEvent, e as emitQueueEvent, c as emitDashboardEvent } from './realtimeService-1524a541.js';
import { a as searchPatientIhsNumber, b as syncEncounterToSatusehat, s as syncPatientAllergiesToSatusehat, c as syncEncounterChiefComplaintCondition, d as syncPatientDiseaseHistoryConditions, e as syncPatientMedicationsToSatusehat, f as syncEncounterAnamnesisObservations } from './satusehat-9041ae48.js';
import 'postgres';
import 'drizzle-orm/postgres-js';
import './realtimeEventBus-093e17ac.js';
import './shared-server-b7e48788.js';
import './constants-4f564993.js';

async function GET({ url, locals }) {
  const date = url.searchParams.get("date");
  const dateFrom = url.searchParams.get("date_from");
  const dateTo = url.searchParams.get("date_to");
  const doctorId = url.searchParams.get("doctor_id");
  const status = url.searchParams.get("status");
  const patientId = url.searchParams.get("patient_id");
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "50");
  const offset = (page - 1) * limit;
  let conditions = [];
  if (dateFrom && dateTo) {
    conditions.push(sql`DATE(${encounters.created_at} AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta') >= ${dateFrom}`);
    conditions.push(sql`DATE(${encounters.created_at} AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta') <= ${dateTo}`);
  } else if (date) {
    conditions.push(sql`DATE(${encounters.created_at} AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta') = ${date}`);
  }
  if (doctorId && doctorId !== "all")
    conditions.push(eq(encounters.doctor_id, doctorId));
  if (status)
    conditions.push(eq(encounters.status, status));
  if (patientId)
    conditions.push(eq(encounters.patient_id, patientId));
  if (locals.user?.role === "dokter" && !patientId && !doctorId) {
    conditions.push(eq(encounters.doctor_id, locals.user.id));
  }
  if (locals.user?.role === "suster" && !patientId && !doctorId) {
    const assignedDoctors = await db.select({ doctor_id: doctorSuster.doctor_id }).from(doctorSuster).where(eq(doctorSuster.suster_id, locals.user.id));
    const assignedDoctorIds = assignedDoctors.map((d) => d.doctor_id);
    if (assignedDoctorIds.length > 0) {
      conditions.push(inArray(encounters.doctor_id, assignedDoctorIds));
    } else {
      return json({ data: [] });
    }
  }
  const whereClause = conditions.length > 0 ? and(...conditions) : void 0;
  const doctors = alias(users, "doctors");
  const kasirs = alias(users, "kasirs");
  const data = await db.select({
    encounter: encounters,
    patient: patients,
    patient_name: patients.nama_lengkap,
    patient_nik: patients.nik,
    doctor_name: doctors.name,
    doctor_code: doctors.doctor_code,
    kasir_name: kasirs.name,
    kasir_profile_image: kasirs.profile_image_url,
    encounter_reason_display: terminologyMaster.display
  }).from(encounters).leftJoin(patients, eq(encounters.patient_id, patients.id)).leftJoin(doctors, eq(encounters.doctor_id, doctors.id)).leftJoin(kasirs, eq(encounters.kasir_id, kasirs.id)).leftJoin(terminologyMaster, eq(encounters.encounter_reason_id, terminologyMaster.id)).where(whereClause).orderBy(desc(encounters.created_at)).limit(limit).offset(offset);
  const selectedEncounterIds = data.map((d) => d.encounter.id);
  let allClinicalPhotos = [];
  if (selectedEncounterIds.length > 0) {
    allClinicalPhotos = await db.select({
      id: documents.id,
      encounter_id: documents.encounter_id,
      file_name: documents.file_name,
      mime_type: documents.mime_type
    }).from(documents).where(
      and(
        inArray(documents.encounter_id, selectedEncounterIds),
        eq(documents.document_type, "clinical_photo")
      )
    );
  }
  const photoMap = {};
  for (const photo of allClinicalPhotos) {
    if (!photoMap[photo.encounter_id])
      photoMap[photo.encounter_id] = [];
    photoMap[photo.encounter_id].push(photo);
  }
  const mergedData = data.map((d) => ({
    ...d,
    clinical_photos: photoMap[d.encounter.id] || []
  }));
  return json({ data: mergedData });
}
async function POST({ request, locals }) {
  try {
    const body = await request.json();
    const [doctor] = await db.select().from(users).where(eq(users.id, body.doctor_id)).limit(1);
    if (!doctor || doctor.role !== "dokter") {
      return json({ error: "Invalid doctor" }, { status: 400 });
    }
    const jakartaNow = new Date((/* @__PURE__ */ new Date()).toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
    const encPrefix = `${jakartaNow.getFullYear()}${String(jakartaNow.getMonth() + 1).padStart(2, "0")}${doctor.doctor_code}`;
    const [{ maxSeq }] = await db.select({
      maxSeq: sql`COALESCE(MAX(CASE WHEN ${encounters.id} LIKE ${encPrefix + "%"} THEN CAST(SUBSTRING(${encounters.id}, ${encPrefix.length + 1}) AS INTEGER) ELSE 0 END), 0)`
    }).from(encounters);
    let nextSeq = Number(maxSeq) + 1;
    let encId = encPrefix + String(nextSeq).padStart(6, "0");
    while (true) {
      const [existing] = await db.select({ id: encounters.id }).from(encounters).where(eq(encounters.id, encId)).limit(1);
      if (!existing)
        break;
      nextSeq++;
      encId = encPrefix + String(nextSeq).padStart(6, "0");
    }
    const [{ maxQueue }] = await db.select({
      maxQueue: sql`COALESCE(MAX(${encounters.queue_number}), 0)`
    }).from(encounters).where(sql`DATE(${encounters.created_at} AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta') = (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Jakarta')::date`);
    const queueNumber = Number(maxQueue) + 1;
    let encounterReasonId = null;
    const complaintCode = body.chief_complaint_code;
    const complaintDisplay = body.chief_complaint_display;
    if (complaintCode && complaintDisplay) {
      encounterReasonId = await getOrCreateTerminology(complaintCode, complaintDisplay, "SNOMED");
    }
    let sendToSatusehat = false;
    let resolvedIhsNumber = null;
    let patientLookupStatus = null;
    if (body.send_to_satusehat && body.patient_id) {
      const [patient] = await db.select({
        id: patients.id,
        nik: patients.nik,
        ihs_number: patients.ihs_number,
        ihs_lookup_status: patients.ihs_lookup_status,
        nama_lengkap: patients.nama_lengkap,
        birth_date: patients.birth_date,
        gender: patients.gender
      }).from(patients).where(eq(patients.id, body.patient_id)).limit(1);
      sendToSatusehat = Boolean(patient && /^\d{16}$/.test(String(patient.nik || "").trim()));
      resolvedIhsNumber = patient?.ihs_number || null;
      patientLookupStatus = patient?.ihs_lookup_status || null;
      if (sendToSatusehat && !resolvedIhsNumber && !patientLookupStatus) {
        try {
          const lookup = await searchPatientIhsNumber(patient);
          resolvedIhsNumber = lookup.ihsNumber;
          patientLookupStatus = lookup.status;
          const identityMismatch = lookup.status === "found" && (lookup.match.name && lookup.match.name.trim().toLocaleLowerCase() !== String(patient.nama_lengkap || "").trim().toLocaleLowerCase() || lookup.match.birthDate && lookup.match.birthDate.slice(0, 10) !== String(patient.birth_date || "").slice(0, 10) || lookup.match.gender && lookup.match.gender !== patient.gender);
          await db.update(patients).set({
            ihs_number: lookup.ihsNumber,
            ihs_lookup_status: lookup.status,
            ihs_checked_at: /* @__PURE__ */ new Date(),
            updated_at: /* @__PURE__ */ new Date()
          }).where(eq(patients.id, body.patient_id));
          if (lookup.ihsNumber)
            emitPatientEvent("patient_updated", body.patient_id, { ihs_number: lookup.ihsNumber, ihs_lookup_status: lookup.status }, locals?.user?.id);
          if (identityMismatch && !body.confirm_satusehat_identity_mismatch) {
            return json({ error: "Data pasien SATUSEHAT berbeda. Periksa nama, tanggal lahir, dan jenis kelamin sebelum melanjutkan.", identity_mismatch: true }, { status: 409 });
          }
        } catch (satusehatErr) {
          console.error("SATUSEHAT IHS lookup failed");
          patientLookupStatus = "error";
          await db.update(patients).set({ ihs_lookup_status: "error", ihs_checked_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() }).where(eq(patients.id, body.patient_id));
        }
      }
      sendToSatusehat = Boolean(sendToSatusehat && resolvedIhsNumber);
    }
    const [encounter] = await db.insert(encounters).values({
      id: encId,
      patient_id: body.patient_id,
      kasir_id: locals?.user?.id || null,
      doctor_id: body.doctor_id,
      queue_number: queueNumber,
      form_mode: body.form_mode || "SOAP",
      status: "Planned",
      encounter_reason_id: encounterReasonId,
      reason_type: body.reason_type || null,
      location_id: body.location_id || null,
      send_to_satusehat: sendToSatusehat
    }).returning();
    if (body.tekanan_darah) {
      await db.update(patients).set({ tekanan_darah: body.tekanan_darah }).where(eq(patients.id, body.patient_id));
      emitPatientEvent("patient_updated", body.patient_id, { tekanan_darah: body.tekanan_darah }, locals?.user?.id);
    }
    await db.insert(statusHistory).values({
      encounter_id: encId,
      status: "Arrived",
      start_at: /* @__PURE__ */ new Date()
    });
    if (sendToSatusehat && resolvedIhsNumber) {
      try {
        const ssEncounter = await syncEncounterToSatusehat(encId);
        const satusehatEncounterId = ssEncounter?.id || null;
        if (satusehatEncounterId) {
          await syncPatientAllergiesToSatusehat({
            patientId: body.patient_id,
            onlyUnsent: true,
            lookupIhsIfMissing: false,
            satusehatEncounterId,
            fallbackDoctor: doctor
          });
          await syncEncounterChiefComplaintCondition(encId);
          await syncPatientDiseaseHistoryConditions({
            patientId: body.patient_id,
            satusehatEncounterId,
            encounterId: encId,
            fallbackDoctor: doctor
          });
          await syncPatientMedicationsToSatusehat({
            patientId: body.patient_id,
            satusehatEncounterId,
            encounterId: encId,
            onlyUnsent: true
          });
          await syncEncounterAnamnesisObservations(encId);
        }
      } catch (satusehatErr) {
        console.error("SATUSEHAT Encounter/Allergy/Condition sync error:", satusehatErr);
      }
    }
    const eventPayload = {
      encounter,
      patient_name: body.patient_name || "Patient",
      doctor_name: doctor.name,
      queue_number: queueNumber
    };
    emitQueueEvent("queue_created", eventPayload, locals?.user?.id);
    emitDashboardEvent("encounter_created", eventPayload, locals?.user?.id);
    return json({ encounter, queue_number: queueNumber, patient_lookup_status: patientLookupStatus }, { status: 201 });
  } catch (err) {
    console.error("POST /api/encounters error:", err);
    return json({ error: "Internal Error", message: String(err?.message || err) }, { status: 500 });
  }
}

export { GET, POST };
//# sourceMappingURL=_server-a58a1098.js.map
