CREATE TABLE `leads` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`reference` text NOT NULL,
	`couple_name` text NOT NULL,
	`whatsapp` text NOT NULL,
	`email` text,
	`group_size` text DEFAULT '1' NOT NULL,
	`motivation` text DEFAULT 'reconnection' NOT NULL,
	`consent` integer DEFAULT true NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `leads_reference_unique` ON `leads` (`reference`);