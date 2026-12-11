"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTenantSchema = exports.createTenantSchema = void 0;
const zod_1 = require("zod");
exports.createTenantSchema = zod_1.z.object({
    name: zod_1.z.string().min(2, 'Full legal name required'),
    email: zod_1.z.string().email('Valid email required'),
    phone: zod_1.z.string().optional(),
    mobile: zod_1.z.string().optional(),
    propertyId: zod_1.z.number().int().optional(),
    propertyName: zod_1.z.string().optional(),
    unitId: zod_1.z.number().int().optional().nullable(),
    unitNumber: zod_1.z.string().optional().nullable(),
    status: zod_1.z.enum(['Active', 'Pending', 'Notice_Given', 'Past', 'Archived']).default('Active').optional(),
    emergencyContact: zod_1.z.string().optional().nullable(),
    vehiclePlate: zod_1.z.string().optional().nullable(),
    moveInDate: zod_1.z.string().optional().nullable(),
    moveOutDate: zod_1.z.string().optional().nullable(),
    privateNotes: zod_1.z.string().optional().nullable(),
    notes: zod_1.z.string().optional().nullable(),
    createPortalLogin: zod_1.z.boolean().default(true).optional(),
    password: zod_1.z.string().optional().nullable(),
}).passthrough();
exports.updateTenantSchema = exports.createTenantSchema.partial();
//# sourceMappingURL=tenant.validator.js.map