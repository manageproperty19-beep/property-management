"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBroadcastSchema = exports.toggleShiftSchema = exports.updateStaffSchema = exports.createStaffSchema = exports.createVisitorPassSchema = exports.assignParkingStallSchema = exports.createParkingStallSchema = exports.updateVendorSchema = exports.createVendorSchema = void 0;
const zod_1 = require("zod");
exports.createVendorSchema = zod_1.z.object({
    name: zod_1.z.string().min(2, 'Vendor name is required'),
    category: zod_1.z.string().min(2, 'Category is required'),
    phone: zod_1.z.string().optional().default('+1 (555) 000-0000'),
    email: zod_1.z.string().optional(),
    contactPerson: zod_1.z.string().optional(),
    address: zod_1.z.string().optional(),
    coiVerified: zod_1.z.boolean().optional().default(true),
    w9OnFile: zod_1.z.boolean().optional().default(true),
    paymentTerms: zod_1.z.string().optional().default('Net 30'),
    paymentMethod: zod_1.z.string().optional().default('ACH Bank Transfer'),
    bankAccountMasked: zod_1.z.string().optional(),
});
exports.updateVendorSchema = exports.createVendorSchema.partial();
exports.createParkingStallSchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().optional(),
    stallNumber: zod_1.z.string().optional(),
    spotNumber: zod_1.z.string().optional(),
    stallType: zod_1.z.string().optional().default('Standard_Covered'),
    spotType: zod_1.z.string().optional(),
    monthlyFee: zod_1.z.coerce.number().nonnegative().optional().default(150),
    propertyName: zod_1.z.string().optional(),
    lotLocation: zod_1.z.string().optional(),
    assignedResident: zod_1.z.string().optional().nullable(),
    unitNumber: zod_1.z.string().optional(),
    vehicle: zod_1.z.string().optional(),
    licensePlate: zod_1.z.string().optional(),
    permitTag: zod_1.z.string().optional(),
    status: zod_1.z.string().optional(),
}).passthrough();
exports.assignParkingStallSchema = zod_1.z.object({
    tenantId: zod_1.z.coerce.number().int().optional().nullable(),
    vehiclePlate: zod_1.z.string().optional().nullable(),
    unitNumber: zod_1.z.string().optional(),
    assignedResident: zod_1.z.string().optional(),
    propertyName: zod_1.z.string().optional(),
    propertyId: zod_1.z.union([zod_1.z.number(), zod_1.z.string()]).optional(),
    licensePlate: zod_1.z.string().optional(),
    permitTag: zod_1.z.string().optional(),
    monthlyFee: zod_1.z.union([zod_1.z.number(), zod_1.z.string()]).optional(),
}).passthrough();
exports.createVisitorPassSchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().optional(),
    hostTenantId: zod_1.z.coerce.number().int().optional(),
    unitNumber: zod_1.z.string().optional().default('T2'),
    guestName: zod_1.z.string().min(1, 'Guest name is required'),
    guestPhone: zod_1.z.string().optional().nullable(),
    phone: zod_1.z.string().optional().nullable(),
    guestPlate: zod_1.z.string().optional().nullable(),
    vehiclePlate: zod_1.z.string().optional().nullable(),
    entryMethod: zod_1.z.string().optional().default('Front Desk / Intercom'),
    expiresAt: zod_1.z.string().optional().nullable(),
    expectedDate: zod_1.z.string().optional().nullable(),
    hostResident: zod_1.z.string().optional().nullable(),
    propertyName: zod_1.z.string().optional().nullable(),
    parkingStall: zod_1.z.string().optional().nullable(),
    notes: zod_1.z.string().optional().nullable(),
});
exports.createStaffSchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive('Please select a valid property'),
    name: zod_1.z.string().min(2, 'Staff full name is required'),
    roleTitle: zod_1.z.string().optional(),
    role: zod_1.z.string().optional(),
    phone: zod_1.z.string().optional().default(''),
    email: zod_1.z.string().email('Valid email address is required'),
    fobKeyId: zod_1.z.string().optional().nullable(),
    keyFobId: zod_1.z.string().optional().nullable(),
    department: zod_1.z.string().optional().nullable(),
    shift: zod_1.z.string().optional().nullable(),
    activeKeys: zod_1.z.string().optional().nullable(),
}).refine((data) => Boolean(data.roleTitle || data.role), {
    message: 'Role / Title is required',
    path: ['roleTitle'],
});
exports.updateStaffSchema = zod_1.z.object({
    propertyId: zod_1.z.coerce.number().int().positive().optional(),
    name: zod_1.z.string().min(2).optional(),
    roleTitle: zod_1.z.string().optional(),
    role: zod_1.z.string().optional(),
    phone: zod_1.z.string().optional(),
    email: zod_1.z.string().email().optional(),
    fobKeyId: zod_1.z.string().optional().nullable(),
    keyFobId: zod_1.z.string().optional().nullable(),
    department: zod_1.z.string().optional().nullable(),
    shift: zod_1.z.string().optional().nullable(),
    activeKeys: zod_1.z.string().optional().nullable(),
});
exports.toggleShiftSchema = zod_1.z.object({
    shiftStatus: zod_1.z.enum(['On_Duty', 'Off_Duty']),
});
exports.createBroadcastSchema = zod_1.z.object({
    propertyId: zod_1.z.number().int().optional(), // null for portfolio wide
    title: zod_1.z.string().min(3),
    content: zod_1.z.string().min(5),
    targetAudience: zod_1.z.string().default('All Building Residents'),
    isUrgent: zod_1.z.boolean().default(false),
});
//# sourceMappingURL=operation.validator.js.map