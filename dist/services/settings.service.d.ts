import { AuthUserPayload } from '../types/index.js';
export declare class SettingsService {
    static getUserRbac(email: string): Promise<{
        email: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        permissions: {
            canViewTenants: boolean;
            canAddTenants: boolean;
            canEditTenants: boolean;
            canDeleteTenants: boolean;
            canViewProperties: boolean;
            canAddProperties: boolean;
            canEditProperties: boolean;
            canDeleteProperties: boolean;
            isCustomOverride: boolean;
        };
    }>;
    static updateUserRbac(email: string, permissions: any, reason: string, adminUser: AuthUserPayload): Promise<{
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
    }>;
    static resetUserRbac(email: string, reason: string | undefined, adminUser: AuthUserPayload): Promise<{
        success: boolean;
        message: string;
    }>;
    static listAuditLogs(query: any): Promise<{
        items: {
            userId: number | null;
            auditId: string;
            userLabel: string;
            action: string;
            target: string;
            beforeAfter: string | null;
            reason: string;
            createdAt: Date;
            id: number;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    static purgeAllData(): Promise<{
        success: boolean;
        message: string;
    }>;
    private static cachedCompanySettings;
    static getCompanySettings(): Promise<any>;
    static updateCompanySettings(data: any, adminUser?: any): Promise<any>;
}
