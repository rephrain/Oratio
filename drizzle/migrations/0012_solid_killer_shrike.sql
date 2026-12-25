ALTER TABLE "encounter_referrals" ADD COLUMN "follow_up_type" varchar(20) DEFAULT 'control';--> statement-breakpoint
ALTER TABLE "encounter_referrals" ADD COLUMN "target_doctor_id" uuid;--> statement-breakpoint
ALTER TABLE "encounter_referrals" ADD COLUMN "occurrence_date" date;--> statement-breakpoint
ALTER TABLE "encounter_referrals" ADD COLUMN "patient_instruction" text;--> statement-breakpoint
ALTER TABLE "encounter_referrals" ADD COLUMN "status" varchar(20) DEFAULT 'active';--> statement-breakpoint
ALTER TABLE "encounter_referrals" ADD COLUMN "satusehat_sent_at" timestamp;--> statement-breakpoint
ALTER TABLE "encounter_referrals" ADD CONSTRAINT "encounter_referrals_target_doctor_id_users_id_fk" FOREIGN KEY ("target_doctor_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;