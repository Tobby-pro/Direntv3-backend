CREATE TABLE "users" (
	"id" text PRIMARY KEY NOT NULL,
	"phone" text,
	"email" text,
	"google_id" text,
	"role" text DEFAULT 'USER',
	"nin" text,
	"nin_status" text DEFAULT 'UNVERIFIED',
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "providers" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"business_name" text,
	"address" text,
	"verified" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" text PRIMARY KEY NOT NULL,
	"provider_id" text,
	"title" text,
	"description" text,
	"price" integer,
	"location" text,
	"images" text[],
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "phone_otps" (
	"id" text PRIMARY KEY NOT NULL,
	"phone" text,
	"otp" text,
	"expires_at" timestamp,
	"used" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "refresh_tokens" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"token" text,
	"created_at" timestamp DEFAULT now(),
	"expires_at" timestamp
);
--> statement-breakpoint
CREATE UNIQUE INDEX "users_google_id_unique" ON "users" USING btree ("google_id");--> statement-breakpoint
CREATE UNIQUE INDEX "providers_user_id_unique" ON "providers" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "refresh_tokens_token_unique" ON "refresh_tokens" USING btree ("token");