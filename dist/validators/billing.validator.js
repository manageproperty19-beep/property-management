"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateExpenseSchema = exports.createExpenseSchema = exports.refundDepositSchema = exports.deductDepositSchema = exports.createAdjustmentSchema = exports.reverseReceiptSchema = exports.voidInvoiceSchema = exports.payInvoiceSchema = exports.createInvoiceSchema = void 0;
const zod_1 = require("zod");
exports.createInvoiceSchema = zod_1.z.object({
    tenantId: zod_1.z.number().int(),
    unitId: zod_1.z.number().int(),
    description: zod_1.z.string().min(3, 'Description is required'),
    amount: zod_1.z.number().positive('Invoice amount must be positive'),
    dueDate: zod_1.z.string(),
});
exports.payInvoiceSchema = zod_1.z.object({
    amountPaid: zod_1.z.number().positive('Payment amount must be positive'),
    paymentMethod: zod_1.z.string().min(2, 'Payment method required'),
    referenceNotes: zod_1.z.string().optional(),
    idempotencyKey: zod_1.z.string().optional(),
});
exports.voidInvoiceSchema = zod_1.z.object({
    voidReason: zod_1.z.string().min(5, 'Reason for voiding is required'),
});
exports.reverseReceiptSchema = zod_1.z.object({
    reason: zod_1.z.string().min(5, 'Reason for receipt reversal is required'),
});
exports.createAdjustmentSchema = zod_1.z.object({
    tenantId: zod_1.z.number().int(),
    propertyId: zod_1.z.number().int(),
    type: zod_1.z.enum(['Credit (Concession)', 'Late Fee Waiver', 'Debit Charge', 'Security Deposit Credit']),
    amount: zod_1.z.number().positive('Adjustment amount must be positive'),
    reason: zod_1.z.string().min(5, 'Mandatory justification for ledger adjustment'),
});
exports.deductDepositSchema = zod_1.z.object({
    proposedDeduction: zod_1.z.number().nonnegative(),
    deductionReason: zod_1.z.string().min(5, 'Reason for deduction is required'),
    linkedInvoicePdf: zod_1.z.string().optional(),
});
exports.refundDepositSchema = zod_1.z.object({
    refundMethod: zod_1.z.enum(['Direct Deposit (ACH)', 'Check', 'Wire Transfer']).default('Direct Deposit (ACH)'),
    dispositionNotes: zod_1.z.string().optional(),
});
exports.createExpenseSchema = zod_1.z.object({
    propertyId: zod_1.z.number().int(),
    vendorId: zod_1.z.number().int().optional(),
    category: zod_1.z.string().min(2, 'Category is required'),
    description: zod_1.z.string().min(3, 'Description is required'),
    amount: zod_1.z.number().positive('Amount must be positive'),
    date: zod_1.z.string().optional(),
    isPaid: zod_1.z.boolean().default(false),
});
exports.updateExpenseSchema = exports.createExpenseSchema.partial();
//# sourceMappingURL=billing.validator.js.map