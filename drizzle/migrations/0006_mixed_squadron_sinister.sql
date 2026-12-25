ALTER TABLE "patient_allergy" ALTER COLUMN "patient_id" SET DATA TYPE varchar(10);--> statement-breakpoint
ALTER TABLE "encounters" ADD COLUMN "satusehat_encounter_id" uuid;--> statement-breakpoint
ALTER TABLE "patient_allergy" ADD COLUMN "satusehat_id" uuid;--> statement-breakpoint
ALTER TABLE "patient_allergy" ADD COLUMN "recorded_by" uuid;--> statement-breakpoint
ALTER TABLE "patient_allergy" ADD COLUMN "satusehat_sent_at" timestamp;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "ihs_practitioner_id" varchar(30);--> statement-breakpoint
ALTER TABLE "patient_allergy" ADD CONSTRAINT "patient_allergy_recorded_by_users_id_fk" FOREIGN KEY ("recorded_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;