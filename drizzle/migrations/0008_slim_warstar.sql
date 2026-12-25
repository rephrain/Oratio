ALTER TABLE "encounters" ADD COLUMN "satusehat_chief_complaint_id" uuid;--> statement-breakpoint
ALTER TABLE "odontogram_diagnoses" ADD COLUMN "satusehat_sent_at" timestamp;--> statement-breakpoint
ALTER TABLE "patient_disease_history" ADD COLUMN "encounter_id" varchar(30);--> statement-breakpoint
ALTER TABLE "patient_disease_history" ADD COLUMN "satusehat_id" uuid;--> statement-breakpoint
ALTER TABLE "patient_disease_history" ADD COLUMN "satusehat_sent_at" timestamp;