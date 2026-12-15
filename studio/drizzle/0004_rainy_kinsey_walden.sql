CREATE TABLE `team_comments` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`book_id` text NOT NULL,
	`version_id` text NOT NULL,
	`revision` text NOT NULL,
	`participant` text NOT NULL,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`page` integer NOT NULL,
	`body` text NOT NULL,
	`created_at` integer NOT NULL,
	`resolved` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`version_id`) REFERENCES `versions`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `team_version_comments` ON `team_comments` (`book_id`,`version_id`,`id`);--> statement-breakpoint
CREATE INDEX `team_spread_comments` ON `team_comments` (`book_id`,`version_id`,`page`,`id`);--> statement-breakpoint
CREATE TABLE `team_decisions` (
	`book_id` text NOT NULL,
	`participant` text NOT NULL,
	`revision` text NOT NULL,
	`decision` text NOT NULL,
	`created_at` integer NOT NULL,
	PRIMARY KEY(`book_id`, `participant`),
	FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `team_members` (
	`id` text PRIMARY KEY NOT NULL,
	`book_id` text NOT NULL,
	`digest` text,
	`member` text,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`expires` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `team_members_digest_unique` ON `team_members` (`digest`);--> statement-breakpoint
CREATE UNIQUE INDEX `team_book_member` ON `team_members` (`book_id`,`member`);--> statement-breakpoint
CREATE INDEX `team_by_member` ON `team_members` (`member`,`book_id`);--> statement-breakpoint
CREATE TABLE `guest_links` (
	`id` text PRIMARY KEY NOT NULL,
	`book_id` text NOT NULL,
	`source` text NOT NULL,
	`expires` integer NOT NULL,
	FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `guest_links_by_book` ON `guest_links` (`book_id`,`expires`);--> statement-breakpoint
CREATE TABLE `publication_access` (
	`book_id` text PRIMARY KEY NOT NULL,
	`password` text,
	`salt` text,
	`download_version` text,
	`revision` integer NOT NULL,
	FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `api_health` (
	`hour` integer NOT NULL,
	`area` text NOT NULL,
	`status` integer NOT NULL,
	`hits` integer NOT NULL,
	`elapsed` integer NOT NULL,
	`slow` integer NOT NULL,
	`peak` integer NOT NULL,
	PRIMARY KEY(`hour`, `area`, `status`)
);
--> statement-breakpoint
CREATE TABLE `catalog_holds` (
	`book_id` text PRIMARY KEY NOT NULL,
	`reason` text NOT NULL,
	`changed_at` integer NOT NULL,
	FOREIGN KEY (`book_id`) REFERENCES `books`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
ALTER TABLE `uploads` ADD `hashes` text;