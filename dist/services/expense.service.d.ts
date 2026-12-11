import { AuthUserPayload } from '../types/index.js';
export declare class ExpenseService {
    static listExpenses(query: any, user?: AuthUserPayload): Promise<{
        items: {
            id: number;
            propertyId: number;
            propertyName: string;
            vendorId: number | null;
            vendorName: string;
            category: string;
            description: string;
            amount: number;
            date: Date;
            isPaid: boolean;
            paymentState: string;
            status: string;
            paidAt: Date | null;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    static createExpense(data: any): Promise<{
        property: {
            type: string;
            createdAt: Date;
            id: number;
            name: string;
            updatedAt: Date;
            city: string;
            address: string;
            state: string;
            zipCode: string;
            yearBuilt: number | null;
            imageUrl: string | null;
            amenities: import("@prisma/client/runtime/library").JsonValue | null;
            accessNotes: string | null;
            managerId: number | null;
            ownerId: number | null;
        };
        vendor: {
            createdAt: Date;
            id: number;
            name: string;
            email: string;
            phone: string;
            updatedAt: Date;
            category: string;
            coiVerified: boolean;
            w9OnFile: boolean;
            paymentTerms: string;
            bankAccountMasked: string | null;
            isActive: boolean;
        } | null;
    } & {
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        category: string;
        description: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        date: Date;
        vendorId: number | null;
        isPaid: boolean;
    }>;
    static updateExpense(id: number, data: any): Promise<{
        property: {
            type: string;
            createdAt: Date;
            id: number;
            name: string;
            updatedAt: Date;
            city: string;
            address: string;
            state: string;
            zipCode: string;
            yearBuilt: number | null;
            imageUrl: string | null;
            amenities: import("@prisma/client/runtime/library").JsonValue | null;
            accessNotes: string | null;
            managerId: number | null;
            ownerId: number | null;
        };
        vendor: {
            createdAt: Date;
            id: number;
            name: string;
            email: string;
            phone: string;
            updatedAt: Date;
            category: string;
            coiVerified: boolean;
            w9OnFile: boolean;
            paymentTerms: string;
            bankAccountMasked: string | null;
            isActive: boolean;
        } | null;
    } & {
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        category: string;
        description: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        date: Date;
        vendorId: number | null;
        isPaid: boolean;
    }>;
    static deleteExpense(id: number): Promise<{
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        category: string;
        description: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        paidAt: Date | null;
        date: Date;
        vendorId: number | null;
        isPaid: boolean;
    }>;
}
