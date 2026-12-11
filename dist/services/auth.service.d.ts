import { AuthUserPayload, EffectivePermissions } from '../types/index.js';
export declare class AuthService {
    static deactivateUser(email: string): Promise<void>;
    static activateUser(email: string): Promise<void>;
    static getDeactivatedEmailSet(): Promise<Set<string>>;
    static isUserDeactivated(email: string): Promise<boolean>;
    static login(email: string, password: string, _requestedRole?: string): Promise<{
        user: AuthUserPayload;
        permissions: EffectivePermissions;
        tokens: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    static getProfile(userId: number): Promise<{
        user: {
            permissions: {
                userId: number;
                createdAt: Date;
                id: number;
                updatedAt: Date;
                canViewTenants: boolean;
                canAddTenants: boolean;
                canEditTenants: boolean;
                canDeleteTenants: boolean;
                canViewProperties: boolean;
                canAddProperties: boolean;
                canEditProperties: boolean;
                canDeleteProperties: boolean;
            } | null;
            managedProperties: {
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
            }[];
            ownedProperties: {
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
            }[];
            tenantProfile: ({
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
        } & {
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
        permissions: EffectivePermissions;
    }>;
    static refreshToken(refreshToken: string): Promise<{
        accessToken: string;
    }>;
    static forgotPassword(email: string): Promise<{
        sent: boolean;
        resetToken?: undefined;
    } | {
        sent: boolean;
        resetToken: string;
    }>;
    static resetPassword(token: string, newPassword: string): Promise<{
        success: boolean;
    }>;
    static changePassword(userId: number, currentPassword: string, newPassword: string, userEmail?: string, userName?: string, userRole?: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
