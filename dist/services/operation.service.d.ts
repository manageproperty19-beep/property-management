import { AuthUserPayload } from '../types/index.js';
export declare class OperationService {
    static listVendors(): Promise<({
        _count: {
            expenses: number;
        };
    } & {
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
    })[]>;
    static createVendor(data: any): Promise<{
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
    }>;
    static updateVendor(id: number, data: any): Promise<any>;
    static deleteVendor(id: number): Promise<{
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
    } | {
        success: boolean;
        id: number;
    }>;
    static disburseVendor(id: number, amount: number, memo?: string): Promise<{
        success: boolean;
        transactionId: string;
        vendorId: number;
        vendorName: string;
        amount: number;
        memo: string;
    }>;
    private static customCategories;
    static listServiceCategories(): Promise<{
        name: string;
        count: number;
    }[]>;
    static createServiceCategory(name: string): Promise<{
        name: string;
        count: number;
    }>;
    static deleteServiceCategory(nameOrId: string): Promise<{
        success: boolean;
        name: string;
    }>;
    private static customDepartments;
    static listDepartments(): Promise<{
        name: string;
    }[]>;
    static createDepartment(name: string): Promise<{
        name: string;
    }>;
    static deleteDepartment(nameOrId: string): Promise<{
        success: boolean;
        name: string;
    }>;
    static listParkingStalls(query: any): Promise<{
        id: number;
        stallNumber: string;
        spotNumber: string;
        propertyId: number;
        propertyName: string;
        stallType: import(".prisma/client").$Enums.StallType;
        spotType: import(".prisma/client").$Enums.StallType;
        status: import(".prisma/client").$Enums.StallStatus;
        monthlyFee: number;
        assignedTenantId: number | null;
        assignedResident: string | null;
        assignedTenantName: string | null;
        unitNumber: string;
        assignedVehiclePlate: string | null;
        licensePlate: string;
    }[]>;
    static createParkingStall(data: any): Promise<{
        status: import(".prisma/client").$Enums.StallStatus;
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        stallNumber: string;
        stallType: import(".prisma/client").$Enums.StallType;
        monthlyFee: import("@prisma/client/runtime/library").Decimal;
        assignedVehiclePlate: string | null;
        assignedTenantId: number | null;
    }>;
    static assignParkingStall(id: number, tenantId?: number | null, vehiclePlate?: string | null, extraData?: any): Promise<{
        unitNumber: any;
        assignedResident: any;
        assignedTenant: ({
            unit: {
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
            } | null;
        } & {
            status: import(".prisma/client").$Enums.TenantStatus;
            userId: number | null;
            createdAt: Date;
            id: number;
            name: string;
            email: string;
            phone: string;
            updatedAt: Date;
            propertyId: number;
            unitId: number | null;
            emergencyContact: string | null;
            vehiclePlate: string | null;
            moveInDate: Date | null;
            moveOutDate: Date | null;
            privateNotes: string | null;
        }) | null;
        status: import(".prisma/client").$Enums.StallStatus;
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        stallNumber: string;
        stallType: import(".prisma/client").$Enums.StallType;
        monthlyFee: import("@prisma/client/runtime/library").Decimal;
        assignedVehiclePlate: string | null;
        assignedTenantId: number | null;
    }>;
    static vacateParkingStall(id: number): Promise<{
        status: import(".prisma/client").$Enums.StallStatus;
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        stallNumber: string;
        stallType: import(".prisma/client").$Enums.StallType;
        monthlyFee: import("@prisma/client/runtime/library").Decimal;
        assignedVehiclePlate: string | null;
        assignedTenantId: number | null;
    }>;
    static deleteParkingStall(id: number): Promise<{
        status: import(".prisma/client").$Enums.StallStatus;
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        stallNumber: string;
        stallType: import(".prisma/client").$Enums.StallType;
        monthlyFee: import("@prisma/client/runtime/library").Decimal;
        assignedVehiclePlate: string | null;
        assignedTenantId: number | null;
    }>;
    static listVisitors(query: any): Promise<{
        id: number;
        passId: string;
        passCode: string;
        visitorName: string;
        guestName: string;
        phone: string;
        guestPhone: string;
        vehiclePlate: string;
        propertyId: number;
        propertyName: string;
        unitNumber: string;
        hostResident: string;
        status: string;
        isCheckedIn: boolean;
        checkInTime: string;
        expectedDate: string;
        parkingStall: string;
        entryMethod: string;
        expiresAt: string;
    }[]>;
    static issueVisitorPass(data: any): Promise<{
        id: number;
        passId: string;
        passCode: string;
        visitorName: string;
        guestName: string;
        phone: string;
        guestPhone: string;
        vehiclePlate: string;
        propertyId: number;
        propertyName: string;
        unitNumber: string;
        hostResident: any;
        status: string;
        isCheckedIn: boolean;
        checkInTime: string;
        expectedDate: string;
        parkingStall: any;
        entryMethod: string;
        expiresAt: string;
        notes: any;
    }>;
    static checkoutVisitor(idOrCode: any): Promise<{
        createdAt: Date;
        id: number;
        updatedAt: Date;
        propertyId: number;
        unitNumber: string;
        hostTenantId: number;
        passCode: string;
        guestName: string;
        guestPhone: string | null;
        guestPlate: string | null;
        entryMethod: string;
        expiresAt: Date;
        isCheckedIn: boolean;
    } | {
        success: boolean;
        id: any;
        isCheckedIn: boolean;
        status: string;
    }>;
    static listStaff(query: any): Promise<{
        id: number;
        name: string;
        role: string;
        roleTitle: string;
        phone: string;
        email: string;
        department: string;
        shift: string;
        status: string;
        clearanceLevel: string;
        keyFobId: string;
        activeKeys: string;
        propertyId: number;
        propertyName: string;
        assignedProperty: string;
        backgroundCheck: string;
    }[]>;
    static createStaff(data: any): Promise<{
        id: number;
        name: string;
        role: string;
        roleTitle: string;
        phone: string;
        email: string;
        department: any;
        shift: any;
        status: string;
        clearanceLevel: string;
        keyFobId: string;
        activeKeys: any;
        propertyId: number;
        propertyName: string;
        assignedProperty: string;
        backgroundCheck: string;
    }>;
    static updateStaff(id: number, data: any): Promise<any>;
    static toggleStaffShift(id: number, shiftStatus: 'On_Duty' | 'Off_Duty'): Promise<{
        userId: number | null;
        createdAt: Date;
        id: number;
        name: string;
        email: string;
        phone: string;
        updatedAt: Date;
        propertyId: number;
        roleTitle: string;
        shiftStatus: import(".prisma/client").$Enums.ShiftStatus;
        fobKeyId: string | null;
    } | {
        id: number;
        shiftStatus: "On_Duty" | "Off_Duty";
    }>;
    static deleteStaff(id: number): Promise<{
        userId: number | null;
        createdAt: Date;
        id: number;
        name: string;
        email: string;
        phone: string;
        updatedAt: Date;
        propertyId: number;
        roleTitle: string;
        shiftStatus: import(".prisma/client").$Enums.ShiftStatus;
        fobKeyId: string | null;
    } | {
        id: number;
    }>;
    static listBroadcasts(query: any): Promise<({
        property: {
            id: number;
            name: string;
        } | null;
        sentByUser: {
            id: number;
            name: string;
            role: import(".prisma/client").$Enums.UserRole;
        };
    } & {
        createdAt: Date;
        id: number;
        propertyId: number | null;
        title: string;
        broadcastNumber: string;
        content: string;
        targetAudience: string;
        isUrgent: boolean;
        sentByUserId: number;
    })[]>;
    static publishBroadcast(data: any, user: AuthUserPayload): Promise<{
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
        } | null;
        sentByUser: {
            createdAt: Date;
            id: number;
            name: string;
            email: string;
            passwordHash: string;
            phone: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            avatarUrl: string | null;
            updatedAt: Date;
        };
    } & {
        createdAt: Date;
        id: number;
        propertyId: number | null;
        title: string;
        broadcastNumber: string;
        content: string;
        targetAudience: string;
        isUrgent: boolean;
        sentByUserId: number;
    }>;
    static deleteBroadcast(id: number): Promise<{
        createdAt: Date;
        id: number;
        propertyId: number | null;
        title: string;
        broadcastNumber: string;
        content: string;
        targetAudience: string;
        isUrgent: boolean;
        sentByUserId: number;
    }>;
}
