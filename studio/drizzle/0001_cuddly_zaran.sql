CREATE TABLE `accounts` (
	`owner` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`password` text NOT NULL,
	`salt` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `accounts_email_unique` ON `accounts` (`email`);--> statement-breakpoint
CREATE TABLE `attempts` (
	`key` text PRIMARY KEY NOT NULL,
	`tries` integer NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `attempts_by_expiry` ON `attempts` (`expires`);--> statement-breakpoint
CREATE TABLE `authors` (
	`owner` text PRIMARY KEY NOT NULL,
	`handle` text NOT NULL,
	`name` text NOT NULL,
	`bio` text NOT NULL,
	`color` text NOT NULL,
	`visible` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `authors_handle_unique` ON `authors` (`handle`);--> statement-breakpoint
CREATE TABLE `sessions` (
	`digest` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`expires` integer NOT NULL,
	FOREIGN KEY (`owner`) REFERENCES `accounts`(`owner`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `sessions_by_expiry` ON `sessions` (`expires`);--> statement-breakpoint
ALTER TABLE `books` ADD `listed` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `books` ADD `listed_at` integer;--> statement-breakpoint
ALTER TABLE `uploads` ADD `stage` text DEFAULT 'legacy' NOT NULL;--> statement-breakpoint
ALTER TABLE `uploads` ADD `progress` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `uploads` ADD `touched` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `uploads` ADD `message` text;--> statement-breakpoint
ALTER TABLE `versions` ADD `format` text DEFAULT 'image' NOT NULL;