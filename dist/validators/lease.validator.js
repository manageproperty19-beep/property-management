"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.terminateLeaseSchema = exports.signLeaseSchema = exports.updateLeaseSchema = exports.createLeaseSchema = void 0;
const zod_1 = require("zod");
exports.createLeaseSchema = zod_1.z
    .object({
    propertyId: zod_1.z.coerce.number().int().optional(),
    propertyName: zod_1.z.string().optional(),
    unitId: zod_1.z.coerce.number().int().optional(),
    unitNumber: zod_1.z.string().optional(),
    tenantId: zod_1.z.coerce.number().int().optional(),
    tenantName: zod_1.z.string().optional(),
    tenantEmail: zod_1.z.string().optional(),
    startDate: zod_1.z.string().optional(),
    endDate: zod_1.z.string().optional().nullable(),
    monthlyRent: zod_1.z.coerce.number().positive('Monthly rent must be positive').optional(),
    rent: zod_1.z.coerce.number().positive().optional(),
    securityDeposit: zod_1.z.coerce.number().nonnegative().optional(),
    deposit: zod_1.z.coerce.number().nonnegative().optional(),
    status: zod_1.z.string().optional(),
    termsText: zod_1.z.string().optional(),
    leaseType: zod_1.z.string().optional(),
    coSigners: zod_1.z.any().optional(),
    signers: zod_1.z.any().optional(),
    rentSchedule: zod_1.z.any().optional(),
    addenda: zod_1.z.any().optional(),
    specialClauses: zod_1.z.string().optional(),
    dueDay: zod_1.z.string().optional(),
    firstPaymentDate: zod_1.z.string().optional(),
    stateJurisdiction: zod_1.z.string().optional(),
    templateVersion: zod_1.z.string().optional(),
    id: zod_1.z.any().optional(),
})
    .passthrough();
exports.updateLeaseSchema = exports.createLeaseSchema.partial();
exports.signLeaseSchema = zod_1.z.object({
    signatureData: zod_1.z.string().min(5, 'Digital signature data is required'),
    legalName: zod_1.z.string().min(2, 'Signer legal name is required'),
});
exports.terminateLeaseSchema = zod_1.z.object({
    terminationDate: zod_1.z.string(),
    reason: zod_1.z.string().min(5, 'Termination reason is required'),
});
//# sourceMappingURL=lease.validator.js.map