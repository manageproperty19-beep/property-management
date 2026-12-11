"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCompanySettingsSchema = exports.resetRbacSchema = exports.updateRbacSchema = void 0;
const zod_1 = require("zod");
exports.updateRbacSchema = zod_1.z.object({
    permissions: zod_1.z.object({
        canViewTenants: zod_1.z.boolean(),
        canAddTenants: zod_1.z.boolean(),
        canEditTenants: zod_1.z.boolean(),
        canDeleteTenants: zod_1.z.boolean(),
        canViewProperties: zod_1.z.boolean(),
        canAddProperties: zod_1.z.boolean(),
        canEditProperties: zod_1.z.boolean(),
        canDeleteProperties: zod_1.z.boolean(),
    }),
    reason: zod_1.z.string().min(5, 'Mandatory audit reason required'),
});
exports.resetRbacSchema = zod_1.z.object({
    reason: zod_1.z.string().optional(),
});
exports.updateCompanySettingsSchema = zod_1.z.object({
    companyName: zod_1.z.string().min(2, 'Legal management entity name is required'),
    ein: zod_1.z.string().optional(),
    supportEmail: zod_1.z.string().email('Valid support email required').optional().or(zod_1.z.literal('')),
    supportPhone: zod_1.z.string().optional(),
    address: zod_1.z.string().optional(),
    currency: zod_1.z.string().optional(),
    dateFormat: zod_1.z.string().optional(),
    fiscalYearStart: zod_1.z.string().optional(),
    timezone: zod_1.z.string().optional(),
    accountingBasis: zod_1.z.string().optional(),
    lateFeeGracePeriodDays: zod_1.z.number().optional(),
    standardSecurityDepositMonths: zod_1.z.number().optional(),
}).passthrough();
//# sourceMappingURL=settings.validator.js.map