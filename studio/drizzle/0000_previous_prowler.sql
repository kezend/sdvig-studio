CREATE TABLE `books` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`title` text NOT NULL,
	`author` text DEFAULT '' NOT NULL,
	`settings` text NOT NULL,
	`version_id` text NOT NULL,
	`token` text,
	`live_version_id` text,
	`snapshot` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `books_token_unique` ON `books` (`token`);--> statement-breakpoint
CREATE INDEX `by_owner` ON `books` (`owner`,`updated_at`);--> statement-breakpoint
CREATE TABLE `metrics` (
	`version_id` text NOT NULL,
	`page` integer NOT NULL,
	`opens` integer DEFAULT 0 NOT NULL,
	`visits` integer DEFAULT 0 NOT NULL,
	`seconds` integer DEFAULT 0 NOT NULL,
	PRIMARY KEY(`version_id`, `page`),
	FOREIGN KEY (`version_id`) REFERENCES `versions`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `parts` (
	`upload_id` text NOT NULL,
	`name` text NOT NULL,
	`bytes` integer NOT NULL,
	PRIMARY KEY(`upload_id`, `name`),
	FOREIGN KEY (`upload_id`) REFERENCES `uploads`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `uploads` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`book_id` text,
	`title` text NOT NULL,
	`created_at` integer NOT NULL,
	`bytes` integer NOT NULL,
	`split` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `pending_by_owner` ON `uploads` (`owner`,`created_at`);--> statement-breakpoint
CREATE TABLE `versions` (
	`id` text PRIMARY KEY NOT NULL,
	`book_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`bytes` integer NOT NULL,
	`pages` integer NOT NULL,
	`split` text NOT NULL,
	FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `by_book` ON `versions` (`book_id`,`created_at`);