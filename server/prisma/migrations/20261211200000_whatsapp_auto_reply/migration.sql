CREATE TABLE `WhatsAppAutoReply` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `messageId` VARCHAR(255) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `WhatsAppAutoReply_messageId_key`(`messageId`),
    INDEX `WhatsAppAutoReply_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
