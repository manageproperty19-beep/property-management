"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMessageSchema = exports.addTenantNoteSchema = exports.updateAccessNotesSchema = exports.tenantWorkOrderSchema = exports.tenantPaymentSchema = void 0;
const zod_1 = require("zod");
exports.tenantPaymentSchema = zod_1.z.object({
    invoiceId: zod_1.z.number().int().optional().nullable(),
    amount: zod_1.z.number().positive(),
    paymentMethod: zod_1.z.string().min(2),
    isAutopayEnabled: zod_1.z.boolean().default(false),
});
exports.tenantWorkOrderSchema = zod_1.z.object({
    category: zod_1.z.string().optional().default('General'),
    issueLocation: zod_1.z.string().optional().default('Assigned Unit'),
    accessTime: zod_1.z.string().optional().default('Anytime during business hours'),
    description: zod_1.z.string().min(1, 'Please describe the problem'),
    urgency: zod_1.z.string().optional().default('Normal'),
    priority: zod_1.z.string().optional(),
    photoUrls: zod_1.z.array(zod_1.z.string()).optional(),
});
exports.updateAccessNotesSchema = zod_1.z.object({
    accessNotes: zod_1.z.string().min(2, 'Access notes cannot be empty'),
});
exports.addTenantNoteSchema = zod_1.z.object({
    noteText: zod_1.z.string().min(2, 'Note text cannot be empty'),
});
exports.sendMessageSchema = zod_1.z.object({
    threadId: zod_1.z.number().int().optional(),
    recipientId: zod_1.z.number().int(),
    content: zod_1.z.string().min(1, 'Message cannot be empty'),
    attachmentUrls: zod_1.z.array(zod_1.z.string()).optional(),
});
//# sourceMappingURL=portal.validator.js.map