import { z } from 'zod';
export declare const updateRbacSchema: z.ZodObject<{
    permissions: z.ZodObject<{
        canViewTenants: z.ZodBoolean;
        canAddTenants: z.ZodBoolean;
        canEditTenants: z.ZodBoolean;
        canDeleteTenants: z.ZodBoolean;
        canViewProperties: z.ZodBoolean;
        canAddProperties: z.ZodBoolean;
        canEditProperties: z.ZodBoolean;
        canDeleteProperties: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        canViewTenants: boolean;
        canAddTenants: boolean;
        canEditTenants: boolean;
        canDeleteTenants: boolean;
        canViewProperties: boolean;
        canAddProperties: boolean;
        canEditProperties: boolean;
        canDeleteProperties: boolean;
    }, {
        canViewTenants: boolean;
        canAddTenants: boolean;
        canEditTenants: boolean;
        canDeleteTenants: boolean;
        canViewProperties: boolean;
        canAddProperties: boolean;
        canEditProperties: boolean;
        canDeleteProperties: boolean;
    }>;
    reason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    reason: string;
    permissions: {
        canViewTenants: boolean;
        canAddTenants: boolean;
        canEditTenants: boolean;
        canDeleteTenants: boolean;
        canViewProperties: boolean;
        canAddProperties: boolean;
        canEditProperties: boolean;
        canDeleteProperties: boolean;
    };
}, {
    reason: string;
    permissions: {
        canViewTenants: boolean;
        canAddTenants: boolean;
        canEditTenants: boolean;
        canDeleteTenants: boolean;
        canViewProperties: boolean;
        canAddProperties: boolean;
        canEditProperties: boolean;
        canDeleteProperties: boolean;
    };
}>;
export declare const resetRbacSchema: z.ZodObject<{
    reason: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    reason?: string | undefined;
}, {
    reason?: string | undefined;
}>;
export declare const updateCompanySettingsSchema: z.ZodObject<{
    companyName: z.ZodString;
    ein: z.ZodOptional<z.ZodString>;
    supportEmail: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    supportPhone: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    currency: z.ZodOptional<z.ZodString>;
    dateFormat: z.ZodOptional<z.ZodString>;
    fiscalYearStart: z.ZodOptional<z.ZodString>;
    timezone: z.ZodOptional<z.ZodString>;
    accountingBasis: z.ZodOptional<z.ZodString>;
    lateFeeGracePeriodDays: z.ZodOptional<z.ZodNumber>;
    standardSecurityDepositMonths: z.ZodOptional<z.ZodNumber>;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    companyName: z.ZodString;
    ein: z.ZodOptional<z.ZodString>;
    supportEmail: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    supportPhone: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    currency: z.ZodOptional<z.ZodString>;
    dateFormat: z.ZodOptional<z.ZodString>;
    fiscalYearStart: z.ZodOptional<z.ZodString>;
    timezone: z.ZodOptional<z.ZodString>;
    accountingBasis: z.ZodOptional<z.ZodString>;
    lateFeeGracePeriodDays: z.ZodOptional<z.ZodNumber>;
    standardSecurityDepositMonths: z.ZodOptional<z.ZodNumber>;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    companyName: z.ZodString;
    ein: z.ZodOptional<z.ZodString>;
    supportEmail: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    supportPhone: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    currency: z.ZodOptional<z.ZodString>;
    dateFormat: z.ZodOptional<z.ZodString>;
    fiscalYearStart: z.ZodOptional<z.ZodString>;
    timezone: z.ZodOptional<z.ZodString>;
    accountingBasis: z.ZodOptional<z.ZodString>;
    lateFeeGracePeriodDays: z.ZodOptional<z.ZodNumber>;
    standardSecurityDepositMonths: z.ZodOptional<z.ZodNumber>;
}, z.ZodTypeAny, "passthrough">>;
