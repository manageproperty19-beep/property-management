import { z } from 'zod';
export declare const createInvoiceSchema: z.ZodObject<{
    tenantId: z.ZodNumber;
    unitId: z.ZodNumber;
    description: z.ZodString;
    amount: z.ZodNumber;
    dueDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    unitId: number;
    tenantId: number;
    description: string;
    amount: number;
    dueDate: string;
}, {
    unitId: number;
    tenantId: number;
    description: string;
    amount: number;
    dueDate: string;
}>;
export declare const payInvoiceSchema: z.ZodObject<{
    amountPaid: z.ZodNumber;
    paymentMethod: z.ZodString;
    referenceNotes: z.ZodOptional<z.ZodString>;
    idempotencyKey: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    paymentMethod: string;
    amountPaid: number;
    referenceNotes?: string | undefined;
    idempotencyKey?: string | undefined;
}, {
    paymentMethod: string;
    amountPaid: number;
    referenceNotes?: string | undefined;
    idempotencyKey?: string | undefined;
}>;
export declare const voidInvoiceSchema: z.ZodObject<{
    voidReason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    voidReason: string;
}, {
    voidReason: string;
}>;
export declare const reverseReceiptSchema: z.ZodObject<{
    reason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    reason: string;
}, {
    reason: string;
}>;
export declare const createAdjustmentSchema: z.ZodObject<{
    tenantId: z.ZodNumber;
    propertyId: z.ZodNumber;
    type: z.ZodEnum<["Credit (Concession)", "Late Fee Waiver", "Debit Charge", "Security Deposit Credit"]>;
    amount: z.ZodNumber;
    reason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "Credit (Concession)" | "Late Fee Waiver" | "Debit Charge" | "Security Deposit Credit";
    reason: string;
    propertyId: number;
    tenantId: number;
    amount: number;
}, {
    type: "Credit (Concession)" | "Late Fee Waiver" | "Debit Charge" | "Security Deposit Credit";
    reason: string;
    propertyId: number;
    tenantId: number;
    amount: number;
}>;
export declare const deductDepositSchema: z.ZodObject<{
    proposedDeduction: z.ZodNumber;
    deductionReason: z.ZodString;
    linkedInvoicePdf: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    deductionReason: string;
    proposedDeduction: number;
    linkedInvoicePdf?: string | undefined;
}, {
    deductionReason: string;
    proposedDeduction: number;
    linkedInvoicePdf?: string | undefined;
}>;
export declare const refundDepositSchema: z.ZodObject<{
    refundMethod: z.ZodDefault<z.ZodEnum<["Direct Deposit (ACH)", "Check", "Wire Transfer"]>>;
    dispositionNotes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    refundMethod: "Direct Deposit (ACH)" | "Check" | "Wire Transfer";
    dispositionNotes?: string | undefined;
}, {
    refundMethod?: "Direct Deposit (ACH)" | "Check" | "Wire Transfer" | undefined;
    dispositionNotes?: string | undefined;
}>;
export declare const createExpenseSchema: z.ZodObject<{
    propertyId: z.ZodNumber;
    vendorId: z.ZodOptional<z.ZodNumber>;
    category: z.ZodString;
    description: z.ZodString;
    amount: z.ZodNumber;
    date: z.ZodOptional<z.ZodString>;
    isPaid: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    propertyId: number;
    category: string;
    description: string;
    amount: number;
    isPaid: boolean;
    date?: string | undefined;
    vendorId?: number | undefined;
}, {
    propertyId: number;
    category: string;
    description: string;
    amount: number;
    date?: string | undefined;
    vendorId?: number | undefined;
    isPaid?: boolean | undefined;
}>;
export declare const updateExpenseSchema: z.ZodObject<{
    propertyId: z.ZodOptional<z.ZodNumber>;
    vendorId: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    category: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    amount: z.ZodOptional<z.ZodNumber>;
    date: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    isPaid: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    propertyId?: number | undefined;
    category?: string | undefined;
    description?: string | undefined;
    amount?: number | undefined;
    date?: string | undefined;
    vendorId?: number | undefined;
    isPaid?: boolean | undefined;
}, {
    propertyId?: number | undefined;
    category?: string | undefined;
    description?: string | undefined;
    amount?: number | undefined;
    date?: string | undefined;
    vendorId?: number | undefined;
    isPaid?: boolean | undefined;
}>;
