"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsService = void 0;
const database_js_1 = require("../config/database.js");
const constants_js_1 = require("../config/constants.js");
class SettingsService {
    static async getUserRbac(email) {
        const user = await database_js_1.prisma.user.findUnique({
            where: { email: email.toLowerCase() },
            include: { permissions: true },
        });
        if (!user)
            throw new Error('User not found');
        if (user.permissions) {
            return {
                email: user.email,
                name: user.name,
                role: user.role,
                permissions: {
                    canViewTenants: user.permissions.canViewTenants,
                    canAddTenants: user.permissions.canAddTenants,
                    canEditTenants: user.permissions.canEditTenants,
                    canDeleteTenants: user.permissions.canDeleteTenants,
                    canViewProperties: user.permissions.canViewProperties,
                    canAddProperties: user.permissions.canAddProperties,
                    canEditProperties: user.permissions.canEditProperties,
                    canDeleteProperties: user.permissions.canDeleteProperties,
                    isCustomOverride: true,
                },
            };
        }
        return {
            email: user.email,
            name: user.name,
            role: user.role,
            permissions: {
                ...constants_js_1.DEFAULT_ROLE_PERMISSIONS[user.role],
                isCustomOverride: false,
            },
        };
    }
    static async updateUserRbac(email, permissions, reason, adminUser) {
        const user = await database_js_1.prisma.user.findUnique({
            where: { email: email.toLowerCase() },
            include: { permissions: true },
        });
        if (!user)
            throw new Error('User not found');
        const updated = await database_js_1.prisma.userPermission.upsert({
            where: { userId: user.id },
            create: {
                userId: user.id,
                canViewTenants: permissions.canViewTenants,
                canAddTenants: permissions.canAddTenants,
                canEditTenants: permissions.canEditTenants,
                canDeleteTenants: permissions.canDeleteTenants,
                canViewProperties: permissions.canViewProperties,
                canAddProperties: permissions.canAddProperties,
                canEditProperties: permissions.canEditProperties,
                canDeleteProperties: permissions.canDeleteProperties,
            },
            update: {
                canViewTenants: permissions.canViewTenants,
                canAddTenants: permissions.canAddTenants,
                canEditTenants: permissions.canEditTenants,
                canDeleteTenants: permissions.canDeleteTenants,
                canViewProperties: permissions.canViewProperties,
                canAddProperties: permissions.canAddProperties,
                canEditProperties: permissions.canEditProperties,
                canDeleteProperties: permissions.canDeleteProperties,
            },
        });
        // Record Immutable Audit Log
        await database_js_1.prisma.auditLog.create({
            data: {
                auditId: `AUD-${Date.now()}`,
                userId: adminUser.id,
                userLabel: `${adminUser.name} (Admin)`,
                action: 'Updated Account Permissions',
                target: `${user.name} (${user.role})`,
                reason,
            },
        });
        return updated;
    }
    static async resetUserRbac(email, reason, adminUser) {
        const user = await database_js_1.prisma.user.findUnique({
            where: { email: email.toLowerCase() },
            include: { permissions: true },
        });
        if (!user)
            throw new Error('User not found');
        if (user.permissions) {
            await database_js_1.prisma.userPermission.delete({
                where: { userId: user.id },
            });
        }
        await database_js_1.prisma.auditLog.create({
            data: {
                auditId: `AUD-${Date.now()}`,
                userId: adminUser.id,
                userLabel: `${adminUser.name} (Admin)`,
                action: 'Reset User Permissions to Role Defaults',
                target: `${user.name} (${user.role})`,
                reason: reason || 'Reset user to standard tier policy',
            },
        });
        return { success: true, message: 'User permissions reset to role defaults' };
    }
    static async listAuditLogs(query) {
        const page = Math.max(1, parseInt(query.page || '1', 10));
        const limit = Math.min(100, Math.max(1, parseInt(query.limit || '50', 10)));
        const skip = (page - 1) * limit;
        const [total, items] = await Promise.all([
            database_js_1.prisma.auditLog.count(),
            database_js_1.prisma.auditLog.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
        ]);
        return { items, total, page, limit };
    }
    static async purgeAllData() {
        await database_js_1.prisma.auditLog.deleteMany();
        await database_js_1.prisma.message.deleteMany();
        await database_js_1.prisma.messageThread.deleteMany();
        await database_js_1.prisma.receipt.deleteMany();
        await database_js_1.prisma.invoice.deleteMany();
        await database_js_1.prisma.ledgerAdjustment.deleteMany();
        await database_js_1.prisma.securityDeposit.deleteMany();
        await database_js_1.prisma.maintenanceTicket.deleteMany();
        await database_js_1.prisma.preventiveSchedule.deleteMany();
        await database_js_1.prisma.propertyDocument.deleteMany();
        await database_js_1.prisma.visitorPass.deleteMany();
        await database_js_1.prisma.parkingStall.deleteMany();
        await database_js_1.prisma.broadcast.deleteMany();
        await database_js_1.prisma.staff.deleteMany();
        await database_js_1.prisma.expense.deleteMany();
        await database_js_1.prisma.vendor.deleteMany();
        await database_js_1.prisma.lease.deleteMany();
        await database_js_1.prisma.tenant.deleteMany();
        await database_js_1.prisma.unit.deleteMany();
        await database_js_1.prisma.property.deleteMany();
        await database_js_1.prisma.userPermission.deleteMany();
        await database_js_1.prisma.user.deleteMany({
            where: {
                email: {
                    not: 'admin@rentlock.com',
                },
            },
        });
        return {
            success: true,
            message: 'All operational data and non-admin accounts successfully purged. Only Admin retained.',
        };
    }
    // -------------------- COMPANY DEFAULTS & LOCALE --------------------
    static cachedCompanySettings = {
        companyName: 'RentLock Property Holdings LLC',
        ein: '84-2910482',
        supportEmail: 'operations@rentlock.com',
        supportPhone: '+1 (718) 555-0100',
        address: '450 Lexington Ave, Suite 1800, New York, NY 10017',
        currency: 'USD ($)',
        dateFormat: 'MM/DD/YYYY',
        fiscalYearStart: 'January 1',
        timezone: 'America/New_York (EST)',
        accountingBasis: 'Accrual Basis (GAAP)',
        lateFeeGracePeriodDays: 5,
        standardSecurityDepositMonths: 1,
    };
    static async getCompanySettings() {
        try {
            const latest = await database_js_1.prisma.auditLog.findFirst({
                where: { action: 'COMPANY_SETTINGS_SNAPSHOT' },
                orderBy: { createdAt: 'desc' },
            });
            if (latest && latest.reason) {
                try {
                    const parsed = JSON.parse(latest.reason);
                    SettingsService.cachedCompanySettings = {
                        ...SettingsService.cachedCompanySettings,
                        ...parsed,
                    };
                }
                catch { }
            }
        }
        catch (err) {
            console.warn('[SettingsService] Read company settings notice:', err?.message);
        }
        return SettingsService.cachedCompanySettings;
    }
    static async updateCompanySettings(data, adminUser) {
        const merged = {
            ...SettingsService.cachedCompanySettings,
            ...data,
        };
        SettingsService.cachedCompanySettings = merged;
        try {
            await database_js_1.prisma.auditLog.create({
                data: {
                    auditId: `AUD-${Date.now()}`,
                    userId: adminUser?.id,
                    userLabel: adminUser?.name ? `${adminUser.name} (${adminUser.role || 'Admin'})` : 'Robert King (Admin)',
                    action: 'COMPANY_SETTINGS_SNAPSHOT',
                    target: merged.companyName || 'RentLock Property Holdings LLC',
                    beforeAfter: merged.ein || '84-2910482',
                    reason: JSON.stringify(merged),
                },
            });
        }
        catch (err) {
            console.warn('[SettingsService] Write company settings notice:', err?.message);
        }
        return merged;
    }
}
exports.SettingsService = SettingsService;
//# sourceMappingURL=settings.service.js.map