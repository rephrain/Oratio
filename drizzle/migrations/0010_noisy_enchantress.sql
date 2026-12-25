ALTER TYPE "public"."terminology_system" ADD VALUE 'CLINICAL-TERM';--> statement-breakpoint
CREATE TABLE "satusehat_dental_codes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"category" varchar(30) NOT NULL,
	"local_value" varchar(50) NOT NULL,
	"system" text NOT NULL,
	"code" varchar(30) NOT NULL,
	"display" text NOT NULL,
	CONSTRAINT "uq_dental_code" UNIQUE("category","local_value")
);
--> statement-breakpoint
CREATE TABLE "satusehat_observations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"encounter_id" varchar(30) NOT NULL,
	"source_type" varchar(40) NOT NULL,
	"source_key" varchar(60) DEFAULT '' NOT NULL,
	"satusehat_id" uuid,
	"satusehat_sent_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "uq_satusehat_observation" UNIQUE("encounter_id","source_type","source_key")
);
--> statement-breakpoint
ALTER TABLE "encounter_prescriptions" ADD COLUMN "quantity_unit" varchar(10);--> statement-breakpoint
ALTER TABLE "encounter_prescriptions" ADD COLUMN "satusehat_medication_id" uuid;--> statement-breakpoint
ALTER TABLE "encounter_prescriptions" ADD COLUMN "satusehat_id" uuid;--> statement-breakpoint
ALTER TABLE "encounter_prescriptions" ADD COLUMN "satusehat_sent_at" timestamp;--> statement-breakpoint
ALTER TABLE "encounters" ADD COLUMN "pregnancy_status" boolean;--> statement-breakpoint
ALTER TABLE "patient_medication" ADD COLUMN "encounter_id" varchar(30);--> statement-breakpoint
ALTER TABLE "patient_medication" ADD COLUMN "clinical_status" varchar(20) DEFAULT 'active';--> statement-breakpoint
ALTER TABLE "patient_medication" ADD COLUMN "satusehat_medication_id" uuid;--> statement-breakpoint
ALTER TABLE "patient_medication" ADD COLUMN "satusehat_id" uuid;--> statement-breakpoint
ALTER TABLE "patient_medication" ADD COLUMN "satusehat_sent_at" timestamp;--> statement-breakpoint
ALTER TABLE "patients" ADD COLUMN IF NOT EXISTS "ihs_lookup_status" varchar(20);--> statement-breakpoint
ALTER TABLE "patients" ADD COLUMN IF NOT EXISTS "ihs_checked_at" timestamp;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "nik" varchar(20);--> statement-breakpoint
ALTER TABLE "satusehat_observations" ADD CONSTRAINT "satusehat_observations_encounter_id_encounters_id_fk" FOREIGN KEY ("encounter_id") REFERENCES "public"."encounters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_disease_history" ADD CONSTRAINT "patient_disease_history_encounter_id_encounters_id_fk" FOREIGN KEY ("encounter_id") REFERENCES "public"."encounters"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_nik_unique" UNIQUE("nik");