CREATE TABLE "encounter_education" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"encounter_id" varchar(30) NOT NULL,
	"education_key" varchar(20) NOT NULL,
	"satusehat_id" uuid,
	"satusehat_sent_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "uq_encounter_education" UNIQUE("encounter_id","education_key")
);
--> statement-breakpoint
ALTER TABLE "odontogram_procedures" ADD COLUMN "status" varchar(20) DEFAULT 'completed';--> statement-breakpoint
ALTER TABLE "odontogram_procedures" ADD COLUMN "performed_at" timestamp;--> statement-breakpoint
ALTER TABLE "odontogram_procedures" ADD COLUMN "performed_by" uuid;--> statement-breakpoint
ALTER TABLE "odontogram_procedures" ADD COLUMN "satusehat_id" uuid;--> statement-breakpoint
ALTER TABLE "odontogram_procedures" ADD COLUMN "satusehat_sent_at" timestamp;--> statement-breakpoint
ALTER TABLE "encounter_education" ADD CONSTRAINT "encounter_education_encounter_id_encounters_id_fk" FOREIGN KEY ("encounter_id") REFERENCES "public"."encounters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "odontogram_procedures" ADD CONSTRAINT "odontogram_procedures_performed_by_users_id_fk" FOREIGN KEY ("performed_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;