import { z } from 'zod';
export declare const createTicketSchema: z.ZodObject<{
    propertyId: z.ZodOptional<z.ZodNumber>;
    unitId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    tenantId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    title: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    category: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    priority: z.ZodDefault<z.ZodOptional<z.ZodEnum<["Low", "Medium", "High", "Emergency", "Normal", "Urgent"]>>>;
    costEstimate: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    cost: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    assignedStaffId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    assignedTo: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    propertyId: z.ZodOptional<z.ZodNumber>;
    unitId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    tenantId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    title: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    category: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    priority: z.ZodDefault<z.ZodOptional<z.ZodEnum<["Low", "Medium", "High", "Emergency", "Normal", "Urgent"]>>>;
    costEstimate: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    cost: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    assignedStaffId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    assignedTo: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    propertyId: z.ZodOptional<z.ZodNumber>;
    unitId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    tenantId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    title: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    category: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    priority: z.ZodDefault<z.ZodOptional<z.ZodEnum<["Low", "Medium", "High", "Emergency", "Normal", "Urgent"]>>>;
    costEstimate: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    cost: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    assignedStaffId: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    assignedTo: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.ZodTypeAny, "passthrough">>;
export declare const triageTicketSchema: z.ZodObject<{
    status: z.ZodEnum<["Open", "In_Progress", "Pending_Approval", "Resolved", "Closed"]>;
    costEstimate: z.ZodOptional<z.ZodNumber>;
    assignedStaffId: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    status: "Open" | "In_Progress" | "Pending_Approval" | "Resolved" | "Closed";
    costEstimate?: number | undefined;
    assignedStaffId?: number | undefined;
}, {
    status: "Open" | "In_Progress" | "Pending_Approval" | "Resolved" | "Closed";
    costEstimate?: number | undefined;
    assignedStaffId?: number | undefined;
}>;
export declare const createPreventiveScheduleSchema: z.ZodObject<{
    propertyId: z.ZodNumber;
    title: z.ZodString;
    category: z.ZodDefault<z.ZodString>;
    vendor: z.ZodString;
    frequency: z.ZodEnum<["Monthly", "Quarterly", "Semi-Annual", "Annual"]>;
    nextDue: z.ZodString;
    costCap: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    vendor: string;
    propertyId: number;
    category: string;
    title: string;
    frequency: "Monthly" | "Quarterly" | "Semi-Annual" | "Annual";
    nextDue: string;
    costCap: number;
}, {
    vendor: string;
    propertyId: number;
    title: string;
    frequency: "Monthly" | "Quarterly" | "Semi-Annual" | "Annual";
    nextDue: string;
    category?: string | undefined;
    costCap?: number | undefined;
}>;
