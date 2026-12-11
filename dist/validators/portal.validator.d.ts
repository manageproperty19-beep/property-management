import { z } from 'zod';
export declare const tenantPaymentSchema: z.ZodObject<{
    invoiceId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    amount: z.ZodNumber;
    paymentMethod: z.ZodString;
    isAutopayEnabled: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    amount: number;
    paymentMethod: string;
    isAutopayEnabled: boolean;
    invoiceId?: number | null | undefined;
}, {
    amount: number;
    paymentMethod: string;
    invoiceId?: number | null | undefined;
    isAutopayEnabled?: boolean | undefined;
}>;
export declare const tenantWorkOrderSchema: z.ZodObject<{
    category: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    issueLocation: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    accessTime: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    description: z.ZodString;
    urgency: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    priority: z.ZodOptional<z.ZodString>;
    photoUrls: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    category: string;
    description: string;
    issueLocation: string;
    accessTime: string;
    urgency: string;
    priority?: string | undefined;
    photoUrls?: string[] | undefined;
}, {
    description: string;
    category?: string | undefined;
    priority?: string | undefined;
    issueLocation?: string | undefined;
    accessTime?: string | undefined;
    urgency?: string | undefined;
    photoUrls?: string[] | undefined;
}>;
export declare const updateAccessNotesSchema: z.ZodObject<{
    accessNotes: z.ZodString;
}, "strip", z.ZodTypeAny, {
    accessNotes: string;
}, {
    accessNotes: string;
}>;
export declare const addTenantNoteSchema: z.ZodObject<{
    noteText: z.ZodString;
}, "strip", z.ZodTypeAny, {
    noteText: string;
}, {
    noteText: string;
}>;
export declare const sendMessageSchema: z.ZodObject<{
    threadId: z.ZodOptional<z.ZodNumber>;
    recipientId: z.ZodNumber;
    content: z.ZodString;
    attachmentUrls: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    content: string;
    recipientId: number;
    threadId?: number | undefined;
    attachmentUrls?: string[] | undefined;
}, {
    content: string;
    recipientId: number;
    threadId?: number | undefined;
    attachmentUrls?: string[] | undefined;
}>;
