import { pgTable, uuid, varchar, text, integer, bigint, boolean, timestamp, time, date, numeric, unique, pgEnum, primaryKey } from 'drizzle-orm/pg-core';
import { relations, sql } from 'drizzle-orm';

// === Enums (kept from existing where user specified) ===
export const roleEnum = pgEnum('role', ['admin', 'kasir', 'dokter', 'suster']);
export const genderEnum = pgEnum('gender', ['male', 'female']);
export const maritalStatusEnum = pgEnum('marital_status', ['S', 'M', 'W', 'D']);
export const citizenshipEnum = pgEnum('citizenship', ['WNI', 'WNA']);
export const bloodTypeEnum = pgEnum('blood_type', ['A', 'B', 'AB', 'O']);
export const rhesusEnum = pgEnum('rhesus', ['+', '-']);
export const encounterStatusEnum = pgEnum('encounter_status', [
	'Planned', 'In Progress', 'On Hold', 'Discharged', 'Completed', 'Cancelled', 'Discontinued'
]);
export const formModeEnum = pgEnum('form_mode', ['SOAP', 'SOAP_WHO']);
export const paymentModeEnum = pgEnum('payment_mode', ['NORMAL', 'VOUCHER']);
export const terminologySystemEnum = pgEnum('terminology_system', ['SNOMED', 'ICD-10', 'ICD-9-CM', 'KFA', 'CLINICAL-TERM']);
export const statusHistoryStatusEnum = pgEnum('status_history_status', ['Arrived', 'In Progress', 'Finished']);


// =============================================================
// 1. USERS
// =============================================================
export const users = pgTable('users', {
	id: uuid('id').defaultRandom().primaryKey(),
	nik: varchar('nik', { length: 20 }).unique(),
	ihs_practitioner_id: varchar('ihs_practitioner_id', { length: 30 }),
	name: text('name').notNull(),
	username: varchar('username', { length: 50 }).notNull().unique(),
	password_hash: text('password_hash').notNull(),
	role: roleEnum('role').notNull(),
	doctor_code: varchar('doctor_code', { length: 5 }).unique(),  // only for role='dokter'
	profile_image_url: text('profile_image_url'),
	is_active: boolean('is_active').default(true).notNull(),
	created_at: timestamp('created_at').defaultNow().notNull(),
	updated_at: timestamp('updated_at').defaultNow().notNull()
});


// =============================================================
// 2. TERMINOLOGY MASTER
// =============================================================
export const terminologyMaster = pgTable('terminology_master', {
	id: uuid('id').defaultRandom().primaryKey(),
	system: terminologySystemEnum('system').notNull(),
	code: varchar('code', { length: 30 }).notNull(),
	display: text('display').notNull()
}, (table) => ({
	uniqueSystemCode: unique('uq_terminology_system_code').on(table.system, table.code)
}));


// =============================================================
// 3. PATIENTS
// =============================================================
export const patients = pgTable('patients', {
	id: varchar('id', { length: 10 }).primaryKey(),  // O000001 format
	nik: varchar('nik', { length: 20 }).unique(),
	ihs_number: varchar('ihs_number', { length: 30 }),
	ihs_lookup_status: varchar('ihs_lookup_status', { length: 20 }),
	ihs_checked_at: timestamp('ihs_checked_at'),
	nama_lengkap: text('nama_lengkap').notNull(),
	birth_date: date('birth_date').notNull(),
	birthplace: text('birthplace'),
	gender: genderEnum('gender'),
	nomor_kk: varchar('nomor_kk', { length: 20 }),

	// Address
	address: text('address'),
	province: text('province'),
	city: text('city'),
	district: text('district'),
	village: text('village'),
	rt: varchar('rt', { length: 5 }),
	rw: varchar('rw', { length: 5 }),

	// Contact
	handphone: varchar('handphone', { length: 20 }),
	email: text('email'),

	// Personal info
	marital_status: maritalStatusEnum('marital_status'),
	citizenship: citizenshipEnum('citizenship').default('WNI'),

	// Medical background (permanent)
	blood_type: bloodTypeEnum('blood_type'),
	rhesus: rhesusEnum('rhesus'),
	pregnancy_status: boolean('pregnancy_status').default(false),
	tekanan_darah: varchar('tekanan_darah', { length: 20 }),  // e.g. "120/80"

	// Profile document FK
	profile_document_id: uuid('profile_document_id').references(() => documents.id),

	// Audit
	kasir_id: uuid('kasir_id').references(() => users.id),
	created_at: timestamp('created_at').defaultNow().notNull(),
	updated_at: timestamp('updated_at').defaultNow().notNull()
});


// =============================================================
// 4. PATIENT DISEASE HISTORY
//    FK to terminology_master — code, display, category already there
// =============================================================
export const patientDiseaseHistory = pgTable('patient_disease_history', {
	id: uuid('id').defaultRandom().primaryKey(),
	patient_id: varchar('patient_id', { length: 10 }).notNull().references(() => patients.id, { onDelete: 'cascade' }),
	encounter_id: varchar('encounter_id', { length: 30 }).references(() => encounters.id),
	satusehat_id: uuid('satusehat_id'),
	terminology_id: uuid('terminology_id').references(() => terminologyMaster.id),
	type: varchar('type', { length: 20 }).notNull(),  // 'personal' or 'family'
	description: text('description'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 5. PATIENT ALLERGY
// =============================================================
export const patientAllergy = pgTable('patient_allergy', {
	id: uuid('id').defaultRandom().primaryKey(),
	satusehat_id: uuid('satusehat_id'),                       // returned resource id

	patient_id: varchar('patient_id', { length: 10 })
		.notNull()
		.references(() => patients.id, { onDelete: 'cascade' }),
	substance_id: uuid('substance_id')
		.references(() => terminologyMaster.id),
	category: varchar('category', { length: 30 }), // food, medication, environment, biologic
	reaction: varchar('reaction', { length: 50 }),
	reaction_display: text('reaction_display'),

	recorded_by: uuid('recorded_by').references(() => users.id),

	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 6. PATIENT MEDICATION
//    FK to terminology_master for KFA code reference
// =============================================================
export const patientMedication = pgTable('patient_medication', {
	id: uuid('id').defaultRandom().primaryKey(),
	patient_id: varchar('patient_id', { length: 10 }).notNull().references(() => patients.id, { onDelete: 'cascade' }),
	encounter_id: varchar('encounter_id', { length: 30 }),
	terminology_id: uuid('terminology_id').references(() => terminologyMaster.id),
	dosage_form: text('dosage_form'),
	dosage: text('dosage'),
	note: text('note'),
	clinical_status: varchar('clinical_status', { length: 20 }).default('active'), // active | completed | stopped
	satusehat_medication_id: uuid('satusehat_medication_id'),
	satusehat_id: uuid('satusehat_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 7. ENCOUNTERS
// =============================================================
export const encounters = pgTable('encounters', {
	id: varchar('id', { length: 30 }).primaryKey(),  // YYYYMM{DoctorCode}{6-digit-seq}
	satusehat_encounter_id: uuid('satusehat_encounter_id'),

	patient_id: varchar('patient_id', { length: 10 }).notNull().references(() => patients.id, { onDelete: 'cascade' }),
	kasir_id: uuid('kasir_id').references(() => users.id),
	doctor_id: uuid('doctor_id').notNull().references(() => users.id),

	queue_number: integer('queue_number'),
	form_mode: formModeEnum('form_mode').default('SOAP'),
	status: encounterStatusEnum('status').default('Planned').notNull(),
	satusehat_status: varchar('satusehat_status', { length: 20 }),   // last status pushed: arrived | in-progress | finished | cancelled

	// Visit reason — FK to terminology_master (encounter_reason)
	encounter_reason_id: uuid('encounter_reason_id').references(() => terminologyMaster.id),
	reason_type: varchar('reason_type', { length: 15 }),  // Finding, Procedure, Situation, Event

	// SOAP fields (filled by doctor)
	subjective: text('subjective'),
	objective: text('objective'),
	assessment: text('assessment'),
	plan: text('plan'),
	resep: text('resep'),
	keterangan: text('keterangan'),

	// Referral in
	encounter_referral_id: uuid('encounter_referral_id').references(() => encounterReferrals.id),

	// SOAP document
	soap_document_id: uuid('soap_document_id').references(() => documents.id),

	// SATUSEHAT Location
	location_id: uuid('location_id').references(() => locations.id),

	// SATUSEHAT Kemenkes flag
	send_to_satusehat: boolean('send_to_satusehat').default(false).notNull(),
	pregnancy_status: boolean('pregnancy_status'),
	satusehat_chief_complaint_id: uuid('satusehat_chief_complaint_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),

	created_at: timestamp('created_at').defaultNow().notNull(),
	updated_at: timestamp('updated_at').defaultNow().notNull()
});


// =============================================================
// 8. DOCUMENTS
// =============================================================
export const documents = pgTable('documents', {
	id: uuid('id').defaultRandom().primaryKey(),
	patient_id: varchar('patient_id', { length: 10 }).references(() => patients.id, { onDelete: 'set null' }),
	encounter_id: varchar('encounter_id', { length: 30 }).references(() => encounters.id, { onDelete: 'set null' }),
	document_type: varchar('document_type', { length: 50 }),
	file_name: varchar('file_name', { length: 255 }).notNull(),
	file_path: text('file_path').notNull(),
	mime_type: varchar('mime_type', { length: 100 }),
	file_size: bigint('file_size', { mode: 'number' }),
	uploaded_by: uuid('uploaded_by').references(() => users.id),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 9. STATUS HISTORY
// =============================================================
export const statusHistory = pgTable('status_history', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 }).notNull().references(() => encounters.id, { onDelete: 'cascade' }),
	status: statusHistoryStatusEnum('status').notNull(),
	start_at: timestamp('start_at').defaultNow().notNull(),
	end_at: timestamp('end_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
});

// =============================================================
// 10. ENCOUNTER ODONTOGRAMS (header)
// =============================================================
export const encounterOdontograms = pgTable('encounter_odontograms', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 }).notNull().references(() => encounters.id, { onDelete: 'cascade' }),
	dentition_type: varchar('dentition_type', { length: 10 }),  // Adult, Child

	// Oral exam summary
	occlusi: varchar('occlusi', { length: 20 }),
	torus_palatinus: varchar('torus_palatinus', { length: 20 }),
	torus_mandibularis: varchar('torus_mandibularis', { length: 30 }),
	palatum: varchar('palatum', { length: 20 }),
	diastema: text('diastema'),
	gigi_anomali: text('gigi_anomali'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 11. ODONTOGRAM DETAILS (per tooth per surface)
// =============================================================
// ─────────────────────────────────────────────
// LEVEL 1 — Tooth
// One row per tooth per odontogram
// ─────────────────────────────────────────────
export const odontogramTeeth = pgTable('odontogram_teeth', {
	id: uuid('id').defaultRandom().primaryKey(),
	odontogram_id: uuid('odontogram_id')
		.notNull()
		.references(() => encounterOdontograms.id, { onDelete: 'cascade' }),
	tooth_number: varchar('tooth_number', { length: 5 }).notNull(),

	// Tooth-level fields
	keadaan: text('keadaan'),
	protesa: text('protesa'),
	bahan_protesa: text('bahan_protesa'),

	created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
	uniqueTooth: unique('uq_odontogram_tooth')
		.on(table.odontogram_id, table.tooth_number),
}));


// ─────────────────────────────────────────────
// LEVEL 2a — Surface (Geometric Layer)
// One row per anatomical surface (O/B/L/M/D) per tooth
// ─────────────────────────────────────────────
export const odontogramSurfaces = pgTable('odontogram_surfaces', {
	id: uuid('id').defaultRandom().primaryKey(),
	tooth_id: uuid('tooth_id')
		.notNull()
		.references(() => odontogramTeeth.id, { onDelete: 'cascade' }),
	surface: varchar('surface', { length: 1 }).notNull(), // O | B | L | M | D

	created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
	uniqueToothSurface: unique('uq_tooth_surface')
		.on(table.tooth_id, table.surface),
}));

// ─────────────────────────────────────────────
// LEVEL 2b — Restoration (Clinical Entity)
// One row per restoration event/procedure
// ─────────────────────────────────────────────
export const odontogramRestorations = pgTable('odontogram_restorations', {
	id: uuid('id').defaultRandom().primaryKey(),
	tooth_id: uuid('tooth_id')
		.notNull()
		.references(() => odontogramTeeth.id, { onDelete: 'cascade' }),

	restorasi: text('restorasi'),
	bahan_restorasi: text('bahan_restorasi'),

	created_at: timestamp('created_at').defaultNow().notNull(),
});

// ─────────────────────────────────────────────
// LEVEL 2c — Restoration ↔ Surface Mapping (Junction)
// Many-to-many relationship between restorations and surfaces
// ─────────────────────────────────────────────
export const odontogramRestorationSurfaces = pgTable('odontogram_restoration_surfaces', {
	id: uuid('id').defaultRandom().primaryKey(),

	restoration_id: uuid('restoration_id')
		.notNull()
		.references(() => odontogramRestorations.id, { onDelete: 'cascade' }),

	surface_id: uuid('surface_id')
		.notNull()
		.references(() => odontogramSurfaces.id, { onDelete: 'cascade' }),
}, (table) => ({
	uniqueRestorationSurface: unique('uq_restoration_surface')
		.on(table.restoration_id, table.surface_id),
}));


// ─────────────────────────────────────────────
// LEVEL 3a — Diagnoses (ICD-10)
// Many per tooth
// ─────────────────────────────────────────────
export const odontogramDiagnoses = pgTable('odontogram_diagnoses', {
	id: uuid('id').defaultRandom().primaryKey(),
	satusehat_id: uuid('satusehat_id'),
	tooth_id: uuid('tooth_id')
		.notNull()
		.references(() => odontogramTeeth.id, { onDelete: 'cascade' }),
	icd10_id: uuid('icd10_id')
		.notNull()
		.references(() => terminologyMaster.id, { onDelete: 'cascade' }),
	is_primary: boolean('is_primary').default(false).notNull(),
	diagnosis_role: varchar('diagnosis_role', { length: 20 }), // CC, AD, DD, CM, pre-op, post-op, billing
	satusehat_sent_at: timestamp('satusehat_sent_at'),

	created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
	uniqueToothDiagnosis: unique('uq_tooth_icd10')
		.on(table.tooth_id, table.icd10_id),
}));

// ─────────────────────────────────────────────
// LEVEL 3b — Procedures (ICD-9-CM)
// Many per tooth
// ─────────────────────────────────────────────
export const odontogramProcedures = pgTable('odontogram_procedures', {
	id: uuid('id').defaultRandom().primaryKey(),
	tooth_id: uuid('tooth_id')
		.notNull()
		.references(() => odontogramTeeth.id, { onDelete: 'cascade' }),
	icd9cm_id: uuid('icd9cm_id')
		.notNull()
		.references(() => terminologyMaster.id, { onDelete: 'cascade' }),
	status: varchar('status', { length: 20 }).default('completed'), // preparation | in-progress | completed | not-done | entered-in-error
	performed_at: timestamp('performed_at'),
	performed_by: uuid('performed_by').references(() => users.id),
	satusehat_id: uuid('satusehat_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),

	created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
	uniqueToothProcedure: unique('uq_tooth_icd9cm')
		.on(table.tooth_id, table.icd9cm_id),
}));

// ─────────────────────────────────────────────
// SOAP-mode Diagnoses (ICD-10) & Procedures (ICD-9-CM) without odontogram tooth
// ─────────────────────────────────────────────
export const encounterDiagnoses = pgTable('encounter_diagnoses', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 })
		.notNull()
		.references(() => encounters.id, { onDelete: 'cascade' }),
	icd10_id: uuid('icd10_id')
		.notNull()
		.references(() => terminologyMaster.id, { onDelete: 'cascade' }),
	is_primary: boolean('is_primary').default(false).notNull(),
	diagnosis_role: varchar('diagnosis_role', { length: 20 }), // CC, AD, DD, CM, pre-op, post-op, billing
	satusehat_id: uuid('satusehat_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
	uniqueEncounterDiagnosis: unique('uq_encounter_icd10')
		.on(table.encounter_id, table.icd10_id),
}));

export const encounterProcedures = pgTable('encounter_procedures', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 })
		.notNull()
		.references(() => encounters.id, { onDelete: 'cascade' }),
	icd9cm_id: uuid('icd9cm_id')
		.notNull()
		.references(() => terminologyMaster.id, { onDelete: 'cascade' }),
	status: varchar('status', { length: 20 }).default('completed'), // preparation | in-progress | completed | not-done | entered-in-error
	performed_at: timestamp('performed_at'),
	performed_by: uuid('performed_by').references(() => users.id),
	satusehat_id: uuid('satusehat_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
	uniqueEncounterProcedure: unique('uq_encounter_icd9cm')
		.on(table.encounter_id, table.icd9cm_id),
}));

// ─────────────────────────────────────────────
// LEVEL 3c — Patient Education (SATUSEHAT Requirement 9)
// ─────────────────────────────────────────────
export const encounterEducation = pgTable('encounter_education', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 })
		.notNull()
		.references(() => encounters.id, { onDelete: 'cascade' }),
	education_key: varchar('education_key', { length: 20 }).notNull(), // disease | risk | complication | prognosis | alternative
	satusehat_id: uuid('satusehat_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
	uniqueEncounterEducation: unique('uq_encounter_education').on(table.encounter_id, table.education_key)
}));


// =============================================================
// 12. ENCOUNTER PRESCRIPTIONS
// =============================================================
export const encounterPrescriptions = pgTable('encounter_prescriptions', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 }).notNull().references(() => encounters.id, { onDelete: 'cascade' }),
	terminology_id: uuid('terminology_id').references(() => terminologyMaster.id),
	dosage_form: text('dosage_form'),
	dosage: text('dosage'),
	quantity: integer('quantity'),
	quantity_unit: varchar('quantity_unit', { length: 10 }), // TAB | CAP | ... (orderableDrugForm)
	instruction: text('instruction'),
	satusehat_medication_id: uuid('satusehat_medication_id'),
	satusehat_id: uuid('satusehat_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 13. ENCOUNTER REFERRALS
// =============================================================
export const encounterReferrals = pgTable('encounter_referrals', {
	id: uuid('id').defaultRandom().primaryKey(),
	satusehat_id: uuid('satusehat_id'),
	encounter_id: varchar('encounter_id', { length: 30 })
		.notNull()
		.references(() => encounters.id, { onDelete: 'cascade' }),
	follow_up_type: varchar('follow_up_type', { length: 20 }).default('control'), // control | referral
	target_doctor_id: uuid('target_doctor_id').references(() => users.id),
	doctor_code: varchar('doctor_code', { length: 10 }).notNull(),
	referral_date: date('referral_date').notNull(),
	occurrence_date: date('occurrence_date'),
	patient_instruction: text('patient_instruction'),
	status: varchar('status', { length: 20 }).default('active'), // active | completed | revoked
	note: text('note'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 14. MASTER ITEMS
// =============================================================
export const items = pgTable('items', {
	id: uuid('id').defaultRandom().primaryKey(),

	kode_item: varchar('kode_item', { length: 50 }).notNull(),

	name: varchar('name', { length: 255 }).notNull(),
	price: numeric('price', { precision: 12, scale: 2 }).notNull(),

	item_group: varchar('item_group', { length: 50 }),
	denomination: varchar('denomination', { length: 50 }),

	is_active: boolean('is_active').default(true).notNull(),

	created_at: timestamp('created_at').defaultNow().notNull(),
	updated_at: timestamp('updated_at').defaultNow().notNull()
});

export const doctorItems = pgTable('doctor_items', {
	doctor_id: uuid('doctor_id')
		.notNull()
		.references(() => users.id),

	item_id: uuid('item_id')
		.notNull()
		.references(() => items.id)
}, (table) => ({
	pk: primaryKey(table.doctor_id, table.item_id)
}));


// =============================================================
// 15. ENCOUNTER ITEMS (billing line items)
// =============================================================
export const encounterItems = pgTable('encounter_items', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 }).notNull().references(() => encounters.id, { onDelete: 'cascade' }),
	item_id: uuid('item_id')
		.notNull()
		.references(() => items.id, { onDelete: 'restrict' }),
	quantity: integer('quantity').notNull().default(1),
	price_at_time: integer('price_at_time').notNull(),
	subtotal: integer('subtotal').notNull(),  // computed in app as quantity * price_at_time
	created_at: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
	uniqueEncounterItem: unique('uq_encounter_item').on(table.encounter_id, table.item_id)
}));


// =============================================================
// 16. PAYMENTS
// =============================================================
export const payments = pgTable('payments', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 }).notNull().references(() => encounters.id, { onDelete: 'restrict' }),

	payment_mode: paymentModeEnum('payment_mode').default('NORMAL').notNull(),
	discount_percent: numeric('discount_percent', { precision: 5, scale: 2 }).default('0'),
	discount_amount: integer('discount_amount').default(0),

	total_sales: integer('total_sales').notNull(),
	net_sales: integer('net_sales').notNull(),
	total_paid: integer('total_paid').notNull(),

	payment_type: varchar('payment_type', { length: 50 }).notNull(),
	card_number: varchar('card_number', { length: 30 }),
	reference_number: varchar('reference_number', { length: 50 }),
	note: text('note'),

	proof_document_id: uuid('proof_document_id').references(() => documents.id, { onDelete: 'set null' }),
	doctor_id: uuid('doctor_id').notNull().references(() => users.id),
	cashier_id: uuid('cashier_id').notNull().references(() => users.id),

	paid_at: timestamp('paid_at').defaultNow().notNull(),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 17. SHIFTS (for dokter and kasir)
// =============================================================
export const shifts = pgTable('shifts', {
	id: uuid('id').defaultRandom().primaryKey(),
	user_id: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	day_of_week: integer('day_of_week').notNull(),  // 0=Sunday, 6=Saturday
	start_time: time('start_time').notNull(),
	end_time: time('end_time').notNull(),
	created_at: timestamp('created_at').defaultNow().notNull()
});

// =============================================================
// 17.5. DOKTER - SUSTER (Many-to-Many Relationship)
// =============================================================
export const doctorSuster = pgTable('doctor_suster', {
	doctor_id: uuid('doctor_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	suster_id: uuid('suster_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	created_at: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
	pk: primaryKey({ columns: [table.doctor_id, table.suster_id] })
}));


// =============================================================
// 18. CHAT CONVERSATIONS
// =============================================================
export const chatConversations = pgTable('chat_conversations', {
	id: uuid('id').defaultRandom().primaryKey(),
	participant_a: uuid('participant_a').notNull().references(() => users.id, { onDelete: 'cascade' }),
	participant_b: uuid('participant_b').notNull().references(() => users.id, { onDelete: 'cascade' }),
	last_message_at: timestamp('last_message_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
	uniqueParticipants: unique('uq_chat_participants').on(table.participant_a, table.participant_b)
}));


// =============================================================
// 19. CHAT MESSAGES
// =============================================================
export const chatMessages = pgTable('chat_messages', {
	id: uuid('id').defaultRandom().primaryKey(),
	conversation_id: uuid('conversation_id').notNull().references(() => chatConversations.id, { onDelete: 'cascade' }),
	sender_id: uuid('sender_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	content: text('content').notNull(),
	read_at: timestamp('read_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 20. NOTIFICATIONS (version updates from admin)
// =============================================================
export const notifications = pgTable('notifications', {
	id: uuid('id').defaultRandom().primaryKey(),
	title: varchar('title', { length: 255 }).notNull(),
	description: text('description').notNull(),
	created_by: uuid('created_by').notNull().references(() => users.id, { onDelete: 'cascade' }),
	created_at: timestamp('created_at').defaultNow().notNull()
});

export const notificationReads = pgTable('notification_reads', {
	id: uuid('id').defaultRandom().primaryKey(),
	notification_id: uuid('notification_id').notNull().references(() => notifications.id, { onDelete: 'cascade' }),
	user_id: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	read_at: timestamp('read_at').defaultNow().notNull()
}, (table) => ({
	uniqueNotificationUser: unique('uq_notification_read').on(table.notification_id, table.user_id)
}));


// =============================================================
// 21. REFRESH TOKENS (family-based session rotation)
// =============================================================
export const refreshTokens = pgTable('refresh_tokens', {
	id: uuid('id').defaultRandom().primaryKey(),
	user_id: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	family_id: uuid('family_id').notNull(),
	token_hash: text('token_hash').notNull(),
	expires_at: timestamp('expires_at').notNull(),
	revoked_at: timestamp('revoked_at'),
	replaced_at: timestamp('replaced_at'),
	replaced_by_id: uuid('replaced_by_id'),
	user_agent: text('user_agent'),
	ip_address: varchar('ip_address', { length: 45 }),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 22. AUTH AUDIT LOGS (security monitoring & compliance)
// =============================================================
export const authAuditLogs = pgTable('auth_audit_logs', {
	id: uuid('id').defaultRandom().primaryKey(),
	user_id: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
	event_type: varchar('event_type', { length: 50 }).notNull(),
	ip_address: varchar('ip_address', { length: 45 }),
	user_agent: text('user_agent'),
	details: text('details'),
	created_at: timestamp('created_at').defaultNow().notNull()
});


// =============================================================
// 23. LOCATIONS (SATUSEHAT Location master)
// =============================================================
export const locations = pgTable('locations', {
	id: uuid('id').defaultRandom().primaryKey(),
	code: varchar('code', { length: 50 }).notNull().unique(),
	name: text('name').notNull(),
	created_at: timestamp('created_at').defaultNow().notNull(),
	updated_at: timestamp('updated_at').defaultNow().notNull()
});


// =============================================================
// 24. SATUSEHAT OBSERVATIONS (tracking sent Observation IDs)
// =============================================================
export const satusehatObservations = pgTable('satusehat_observations', {
	id: uuid('id').defaultRandom().primaryKey(),
	encounter_id: varchar('encounter_id', { length: 30 }).notNull().references(() => encounters.id, { onDelete: 'cascade' }),
	source_type: varchar('source_type', { length: 40 }).notNull(),
	source_key: varchar('source_key', { length: 60 }).notNull().default(''),
	satusehat_id: uuid('satusehat_id'),
	satusehat_sent_at: timestamp('satusehat_sent_at'),
	created_at: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
	uniqueSatusehatObservation: unique('uq_satusehat_observation').on(table.encounter_id, table.source_type, table.source_key)
}));


// =============================================================
// 25. SATUSEHAT DENTAL CODES (lookup for Observation coding)
// =============================================================
export const satusehatDentalCodes = pgTable('satusehat_dental_codes', {
	id: uuid('id').defaultRandom().primaryKey(),
	category: varchar('category', { length: 30 }).notNull(),
	local_value: varchar('local_value', { length: 50 }).notNull(),
	system: text('system').notNull(),
	code: varchar('code', { length: 30 }).notNull(),
	display: text('display').notNull()
}, (table) => ({
	uniqueDentalCode: unique('uq_dental_code').on(table.category, table.local_value)
}));



// =============================================================
// RELATIONS
// =============================================================
export const usersRelations = relations(users, ({ many }) => ({
	shifts: many(shifts),
	doctor_encounters: many(encounters, { relationName: 'doctor_to_encounters' }),
	kasir_encounters: many(encounters, { relationName: 'kasir_to_encounters' }),
	registered_patients: many(patients),
	doctorItems: many(doctorItems),
	uploaded_documents: many(documents),
	doctor_payments: many(payments, { relationName: 'doctor_to_payments' }),
	cashier_payments: many(payments, { relationName: 'cashier_to_payments' }),
	sentMessages: many(chatMessages),
	conversationsAsA: many(chatConversations, { relationName: 'participant_a_conversations' }),
	conversationsAsB: many(chatConversations, { relationName: 'participant_b_conversations' }),
	notifications: many(notifications),
	notificationReads: many(notificationReads),
	refreshTokens: many(refreshTokens),
	authAuditLogs: many(authAuditLogs),
	susterAssigned: many(doctorSuster, { relationName: 'doctor_to_suster' }),
	doctorAssigned: many(doctorSuster, { relationName: 'suster_to_doctor' })
}));

export const terminologyMasterRelations = relations(terminologyMaster, ({ many }) => ({
	diseaseHistories: many(patientDiseaseHistory),
	allergies: many(patientAllergy),
	medications: many(patientMedication),
	encounterReasons: many(encounters),
	odontogramDiagnoses: many(odontogramDiagnoses, { relationName: 'icd10_to_odontogram' }),
	odontogramProcedures: many(odontogramProcedures, { relationName: 'icd9cm_to_odontogram' }),
	prescriptions: many(encounterPrescriptions)
}));

export const patientsRelations = relations(patients, ({ one, many }) => ({
	kasir: one(users, { fields: [patients.kasir_id], references: [users.id] }),
	profile_document: one(documents, { fields: [patients.profile_document_id], references: [documents.id] }),
	diseaseHistory: many(patientDiseaseHistory),
	allergies: many(patientAllergy),
	medications: many(patientMedication),
	encounters: many(encounters),
	documents: many(documents)
}));

export const patientDiseaseHistoryRelations = relations(patientDiseaseHistory, ({ one }) => ({
	patient: one(patients, { fields: [patientDiseaseHistory.patient_id], references: [patients.id] }),
	terminology: one(terminologyMaster, { fields: [patientDiseaseHistory.terminology_id], references: [terminologyMaster.id] })
}));

export const patientAllergyRelations = relations(patientAllergy, ({ one }) => ({
	patient: one(patients, { fields: [patientAllergy.patient_id], references: [patients.id] }),
	substance: one(terminologyMaster, { fields: [patientAllergy.substance_id], references: [terminologyMaster.id] })
}));

export const patientMedicationRelations = relations(patientMedication, ({ one }) => ({
	patient: one(patients, { fields: [patientMedication.patient_id], references: [patients.id] }),
	terminology: one(terminologyMaster, { fields: [patientMedication.terminology_id], references: [terminologyMaster.id] })
}));

export const encountersRelations = relations(encounters, ({ one, many }) => ({
	patient: one(patients, { fields: [encounters.patient_id], references: [patients.id] }),
	doctor: one(users, { fields: [encounters.doctor_id], references: [users.id], relationName: 'doctor_to_encounters' }),
	kasir: one(users, { fields: [encounters.kasir_id], references: [users.id], relationName: 'kasir_to_encounters' }),
	encounter_reason: one(terminologyMaster, { fields: [encounters.encounter_reason_id], references: [terminologyMaster.id] }),
	referral_in: one(encounterReferrals, { fields: [encounters.encounter_referral_id], references: [encounterReferrals.id], relationName: 'referral_to_encounter' }),
	soap_document: one(documents, { fields: [encounters.soap_document_id], references: [documents.id] }),
	statusHistory: many(statusHistory),
	odontograms: many(encounterOdontograms),
	prescriptions: many(encounterPrescriptions),
	referrals: many(encounterReferrals),
	encounterItems: many(encounterItems),
	documents: many(documents),
	payments: many(payments)
}));

export const documentsRelations = relations(documents, ({ one }) => ({
	patient: one(patients, { fields: [documents.patient_id], references: [patients.id] }),
	encounter: one(encounters, { fields: [documents.encounter_id], references: [encounters.id] }),
	uploader: one(users, { fields: [documents.uploaded_by], references: [users.id] })
}));

export const statusHistoryRelations = relations(statusHistory, ({ one }) => ({
	encounter: one(encounters, { fields: [statusHistory.encounter_id], references: [encounters.id] })
}));

export const encounterDiagnosesRelations = relations(encounterDiagnoses, ({ one }) => ({
	encounter: one(encounters, { fields: [encounterDiagnoses.encounter_id], references: [encounters.id] }),
	icd10: one(terminologyMaster, { fields: [encounterDiagnoses.icd10_id], references: [terminologyMaster.id] })
}));

export const encounterProceduresRelations = relations(encounterProcedures, ({ one }) => ({
	encounter: one(encounters, { fields: [encounterProcedures.encounter_id], references: [encounters.id] }),
	icd9cm: one(terminologyMaster, { fields: [encounterProcedures.icd9cm_id], references: [terminologyMaster.id] }),
	performer: one(users, { fields: [encounterProcedures.performed_by], references: [users.id] })
}));

export const encounterOdontogramsRelations = relations(encounterOdontograms, ({ one, many }) => ({
	encounter: one(encounters, { fields: [encounterOdontograms.encounter_id], references: [encounters.id] }),
	teeth: many(odontogramTeeth)
}));

export const odontogramTeethRelations = relations(odontogramTeeth, ({ one, many }) => ({
	odontogram: one(encounterOdontograms, { fields: [odontogramTeeth.odontogram_id], references: [encounterOdontograms.id] }),
	surfaces: many(odontogramSurfaces),
	restorations: many(odontogramRestorations),
	diagnoses: many(odontogramDiagnoses),
	procedures: many(odontogramProcedures)
}));

export const odontogramSurfacesRelations = relations(odontogramSurfaces, ({ one, many }) => ({
	tooth: one(odontogramTeeth, { fields: [odontogramSurfaces.tooth_id], references: [odontogramTeeth.id] }),
	restorationSurfaces: many(odontogramRestorationSurfaces)
}));

export const odontogramRestorationsRelations = relations(odontogramRestorations, ({ one, many }) => ({
	tooth: one(odontogramTeeth, { fields: [odontogramRestorations.tooth_id], references: [odontogramTeeth.id] }),
	restorationSurfaces: many(odontogramRestorationSurfaces)
}));

export const odontogramRestorationSurfacesRelations = relations(odontogramRestorationSurfaces, ({ one }) => ({
	restoration: one(odontogramRestorations, { fields: [odontogramRestorationSurfaces.restoration_id], references: [odontogramRestorations.id] }),
	surface: one(odontogramSurfaces, { fields: [odontogramRestorationSurfaces.surface_id], references: [odontogramSurfaces.id] })
}));

export const odontogramDiagnosesRelations = relations(odontogramDiagnoses, ({ one }) => ({
	tooth: one(odontogramTeeth, { fields: [odontogramDiagnoses.tooth_id], references: [odontogramTeeth.id] }),
	icd10: one(terminologyMaster, { fields: [odontogramDiagnoses.icd10_id], references: [terminologyMaster.id], relationName: 'icd10_to_odontogram' })
}));

export const odontogramProceduresRelations = relations(odontogramProcedures, ({ one }) => ({
	tooth: one(odontogramTeeth, { fields: [odontogramProcedures.tooth_id], references: [odontogramTeeth.id] }),
	icd9cm: one(terminologyMaster, { fields: [odontogramProcedures.icd9cm_id], references: [terminologyMaster.id], relationName: 'icd9cm_to_odontogram' })
}));

export const encounterPrescriptionsRelations = relations(encounterPrescriptions, ({ one }) => ({
	encounter: one(encounters, { fields: [encounterPrescriptions.encounter_id], references: [encounters.id] }),
	terminology: one(terminologyMaster, { fields: [encounterPrescriptions.terminology_id], references: [terminologyMaster.id] })
}));

export const encounterReferralsRelations = relations(encounterReferrals, ({ one, many }) => ({
	encounter: one(encounters, { fields: [encounterReferrals.encounter_id], references: [encounters.id] }),
	encounters_referred_in: many(encounters, { relationName: 'referral_to_encounter' })
}));

export const itemsRelations = relations(items, ({ many }) => ({
	doctorItems: many(doctorItems),
	encounterItems: many(encounterItems)
}));

export const doctorItemsRelations = relations(doctorItems, ({ one }) => ({
	doctor: one(users, { fields: [doctorItems.doctor_id], references: [users.id] }),
	item: one(items, { fields: [doctorItems.item_id], references: [items.id] })
}));

export const encounterItemsRelations = relations(encounterItems, ({ one }) => ({
	encounter: one(encounters, { fields: [encounterItems.encounter_id], references: [encounters.id] }),
	item: one(items, { fields: [encounterItems.item_id], references: [items.id] })
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
	encounter: one(encounters, { fields: [payments.encounter_id], references: [encounters.id] }),
	proof_document: one(documents, { fields: [payments.proof_document_id], references: [documents.id] }),
	doctor: one(users, { fields: [payments.doctor_id], references: [users.id], relationName: 'doctor_to_payments' }),
	cashier: one(users, { fields: [payments.cashier_id], references: [users.id], relationName: 'cashier_to_payments' })
}));

export const shiftsRelations = relations(shifts, ({ one }) => ({
	user: one(users, { fields: [shifts.user_id], references: [users.id] })
}));

export const chatConversationsRelations = relations(chatConversations, ({ one, many }) => ({
	participantA: one(users, { fields: [chatConversations.participant_a], references: [users.id], relationName: 'participant_a_conversations' }),
	participantB: one(users, { fields: [chatConversations.participant_b], references: [users.id], relationName: 'participant_b_conversations' }),
	messages: many(chatMessages)
}));

export const chatMessagesRelations = relations(chatMessages, ({ one }) => ({
	conversation: one(chatConversations, { fields: [chatMessages.conversation_id], references: [chatConversations.id] }),
	sender: one(users, { fields: [chatMessages.sender_id], references: [users.id] })
}));

export const notificationsRelations = relations(notifications, ({ one, many }) => ({
	creator: one(users, { fields: [notifications.created_by], references: [users.id] }),
	reads: many(notificationReads)
}));

export const notificationReadsRelations = relations(notificationReads, ({ one }) => ({
	notification: one(notifications, { fields: [notificationReads.notification_id], references: [notifications.id] }),
	user: one(users, { fields: [notificationReads.user_id], references: [users.id] })
}));

export const refreshTokensRelations = relations(refreshTokens, ({ one }) => ({
	user: one(users, { fields: [refreshTokens.user_id], references: [users.id] })
}));

export const authAuditLogsRelations = relations(authAuditLogs, ({ one }) => ({
	user: one(users, { fields: [authAuditLogs.user_id], references: [users.id] })
}));

export const doctorSusterRelations = relations(doctorSuster, ({ one }) => ({
	doctor: one(users, { fields: [doctorSuster.doctor_id], references: [users.id], relationName: 'doctor_to_suster' }),
	suster: one(users, { fields: [doctorSuster.suster_id], references: [users.id], relationName: 'suster_to_doctor' })
}));
