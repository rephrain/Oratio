ALTER TABLE "encounters" ADD COLUMN "send_to_satusehat" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "patient_allergy" ADD COLUMN "category" varchar(30);--> statement-breakpoint
ALTER TABLE "patients" ADD COLUMN "ihs_number" varchar(30);