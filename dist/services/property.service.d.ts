import { AuthUserPayload } from '../types/index.js';
export declare class PropertyService {
    static listProperties(query: any, user?: AuthUserPayload): Promise<{
        items: {
            id: number;
            name: string;
            type: string;
            address: string;
            city: string;
            state: string;
            zipCode: string;
            yearBuilt: number | null;
            imageUrl: string | null;
            image: string | null;
            amenities: import("@prisma/client/runtime/library").JsonValue;
            totalUnits: number;
            occupiedUnits: number;
            occupancyRate: number;
            monthlyRevenue: number;
            manager: string | undefined;
            managerDetails: {
                id: number;
                name: string;
                email: string;
            } | null;
            owner: string | undefined;
            ownerDetails: {
                id: number;
                name: string;
                email: string;
            } | null;
            code: string;
            category: string;
            portfolioGroup: string;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    static getPropertyById(id: number): Promise<{
        manager: string | undefined;
        owner: string | undefined;
        code: string;
        category: string;
        portfolioGroup: string;
        totalUnits: number;
        occupiedUnits: number;
        occupancyRate: number;
        monthlyRevenue: number;
        units: ({
            tenants: {
                status: import(".prisma/client").$Enums.TenantStatus;
                id: number;
                name: string;
                email: string;
                phone: string;
            }[];
        } & {
            status: import(".prisma/client").$Enums.UnitStatus;
            createdAt: Date;
            id: number;
            updatedAt: Date;
            propertyId: number;
            unitNumber: string;
            floor: number;
            bedrooms: number;
            bathrooms: import("@prisma/client/runtime/library").Decimal;
            sqft: number;
            rentAmount: import("@prisma/client/runtime/library").Decimal;
            depositAmount: import("@prisma/client/runtime/library").Decimal;
        })[];
        documents: {
            createdAt: Date;
            id: number;
            name: string;
            propertyId: number;
            category: string;
            fileUrl: string;
            uploadedBy: string;
        }[];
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
    }>;
    static createProperty(data: any): Promise<{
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
    }>;
    static updateProperty(id: number, data: any): Promise<{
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
    }>;
    static deleteProperty(id: number): Promise<{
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
    }>;
    static uploadDocument(propertyId: number, docData: {
        name: string;
        category: string;
        fileUrl: string;
        uploadedBy: string;
    }): Promise<{
        createdAt: Date;
        id: number;
        name: string;
        propertyId: number;
        category: string;
        fileUrl: string;
        uploadedBy: string;
    }>;
    static listDocuments(propertyId: number): Promise<{
        createdAt: Date;
        id: number;
        name: string;
        propertyId: number;
        category: string;
        fileUrl: string;
        uploadedBy: string;
    }[]>;
    private static customPortfolios;
    static listPortfolios(): Promise<string[]>;
    static createPortfolio(name: string): Promise<{
        name: string;
        portfolios: string[];
    }>;
    static deletePortfolio(name: string): Promise<{
        success: boolean;
        portfolios: string[];
    }>;
    static getDefaultPaymentMethods(propertyName?: string, propertyAddress?: string): {
        zelle: {
            isEnabled: boolean;
            recipientName: string;
            zelleEmailOrPhone: string;
            qrCodeUrl: string;
            instructions: string;
        };
        cashApp: {
            isEnabled: boolean;
            recipientName: string;
            cashtag: string;
            qrCodeUrl: string;
            instructions: string;
        };
        cash: {
            isEnabled: boolean;
            payTo: string;
            paymentLocation: string;
            officeHours: string;
            instructions: string;
        };
        check: {
            isEnabled: boolean;
            payableTo: string;
            mailAddress: string;
            memoRequired: string;
            instructions: string;
        };
        moneyOrder: {
            isEnabled: boolean;
            payableTo: string;
            mailAddress: string;
            instructions: string;
        };
        other: {
            isEnabled: boolean;
            methodTitle: string;
            recipientName: string;
            paymentId: string;
            qrCodeUrl: string;
            instructions: string;
        };
    };
    private static sanitizePaymentMethods;
    private static paymentMethodsCache;
    static getPropertyPaymentMethods(propertyId: number): Promise<{
        zelle: any;
        cashApp: any;
        cash: any;
        check: any;
        moneyOrder: any;
        other: any;
    }>;
    static updatePropertyPaymentMethods(propertyId: number, data: any, user?: any): Promise<{
        zelle: any;
        cashApp: any;
        cash: any;
        check: any;
        moneyOrder: any;
        other: any;
    }>;
}
