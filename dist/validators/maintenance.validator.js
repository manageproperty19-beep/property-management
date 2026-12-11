"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPreventiveScheduleSchema = exports.triageTicketSchema = exports.createTicketSchema = void 0;
const zod_1 = require("zod");
exports.createTicketSchema = zod_1.z.object({
    propertyId: zod_1.z.number().int().optional(),
    unitId: zod_1.z.number().int().optional().nullable(),
    tenantId: zod_1.z.number().int().optional().nullable(),
    title: zod_1.z.string().min(1, 'Title is required'),
    description: zod_1.z.string().optional().nullable(),
    category: zod_1.z.string().optional().default('General'),
    priority: zod_1.z.enum(['Low', 'Medium', 'High', 'Emergency', 'Normal', 'Urgent']).optional().default('Medium'),
    costEstimate: zod_1.z.number().nonnegative().optional().nullable(),
    cost: zod_1.z.number().optional().nullable(),
    assignedStaffId: zod_1.z.number().int().optional().nullable(),
    assignedTo: zod_1.z.string().optional().nullable(),
}).passthrough();
exports.triageTicketSchema = zod_1.z.object({
    status: zod_1.z.enum(['Open', 'In_Progress', 'Pending_Approval', 'Resolved', 'Closed']),
    costEstimate: zod_1.z.number().nonnegative().optional(),
    assignedStaffId: zod_1.z.number().int().optional(),
});
exports.createPreventiveScheduleSchema = zod_1.z.object({
    propertyId: zod_1.z.number().int(),
    title: zod_1.z.string().min(5, 'Schedule title is required'),
    category: zod_1.z.string().default('General'),
    vendor: zod_1.z.string().min(2, 'Vendor name is required'),
    frequency: zod_1.z.enum(['Monthly', 'Quarterly', 'Semi-Annual', 'Annual']),
    nextDue: zod_1.z.string(),
    costCap: zod_1.z.number().nonnegative().default(500),
});
//# sourceMappingURL=maintenance.validator.js.map