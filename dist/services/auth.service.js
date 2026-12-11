"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const database_js_1 = require("../config/database.js");
const password_js_1 = require("../utils/password.js");
const token_js_1 = require("../utils/token.js");
const constants_js_1 = require("../config/constants.js");
class AuthService {
    static async deactivateUser(email) {
        const cleanEmail = email?.trim().toLowerCase();
        if (!cleanEmail)
            return;
        await database_js_1.prisma.auditLog.create({
            data: {
                auditId: `AUD-DEACT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                userLabel: 'System Administrator',
                action: 'USER_DEACTIVATED',
                target: cleanEmail,
                beforeAfter: 'Active -> Deactivated',
                reason: 'Account deactivated by administrator',
            },
        });
    }
    static async activateUser(email) {
        const cleanEmail = email?.trim().toLowerCase();
        if (!cleanEmail)
            return;
        await database_js_1.prisma.auditLog.create({
            data: {
                auditId: `AUD-ACT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                userLabel: 'System Administrator',
                action: 'USER_ACTIVATED',
                target: cleanEmail,
                beforeAfter: 'Deactivated -> Active',
                reason: 'Account activated by administrator',
            },
        });
    }
    static async getDeactivatedEmailSet() {
        const logs = await database_js_1.prisma.auditLog.findMany({
            where: {
                action: { in: ['USER_DEACTIVATED', 'USER_ACTIVATED'] },
            },
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
            select: { action: true, target: true },
        });
        const deactivated = new Set();
        for (const log of logs) {
            const targetEmail = log.target?.trim().toLowerCase();
            if (!targetEmail)
                continue;
            if (log.action === 'USER_DEACTIVATED') {
                deactivated.add(targetEmail);
            }
            else if (log.action === 'USER_ACTIVATED') {
                deactivated.delete(targetEmail);
            }
        }
        return deactivated;
    }
    static async isUserDeactivated(email) {
        const cleanEmail = email?.trim().toLowerCase();
        if (!cleanEmail)
            return false;
        const latest = await database_js_1.prisma.auditLog.findFirst({
            where: {
                target: cleanEmail,
                action: { in: ['USER_DEACTIVATED', 'USER_ACTIVATED'] },
            },
            orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
            select: { action: true },
        });
        return latest?.action === 'USER_DEACTIVATED';
    }
    static async login(email, password, _requestedRole) {
        const cleanEmail = email.trim().toLowerCase();
        if (await AuthService.isUserDeactivated(cleanEmail)) {
            const err = new Error('This account has been deactivated / archived. Access is denied.');
            err.statusCode = 403;
            throw err;
        }
        const user = await database_js_1.prisma.user.findUnique({
            where: { email: cleanEmail },
            include: { permissions: true },
        });
        if (!user) {
            const err = new Error('Invalid email or password');
            err.statusCode = 401;
            throw err;
        }
        const isMatch = await (0, password_js_1.comparePassword)(password, user.passwordHash);
        if (!isMatch) {
            const err = new Error('Invalid email or password');
            err.statusCode = 401;
            throw err;
        }
        const authPayload = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            phone: user.phone,
            avatarUrl: user.avatarUrl,
        };
        let permissions;
        if (user.permissions) {
            permissions = {
                canViewTenants: user.permissions.canViewTenants,
                canAddTenants: user.permissions.canAddTenants,
                canEditTenants: user.permissions.canEditTenants,
                canDeleteTenants: user.permissions.canDeleteTenants,
                canViewProperties: user.permissions.canViewProperties,
                canAddProperties: user.permissions.canAddProperties,
                canEditProperties: user.permissions.canEditProperties,
                canDeleteProperties: user.permissions.canDeleteProperties,
                isCustomOverride: true,
            };
        }
        else {
            permissions = {
                ...constants_js_1.DEFAULT_ROLE_PERMISSIONS[user.role],
                isCustomOverride: false,
            };
        }
        const accessToken = (0, token_js_1.generateAccessToken)(authPayload, permissions);
        const refreshToken = (0, token_js_1.generateRefreshToken)(authPayload);
        return {
            user: authPayload,
            permissions,
            tokens: {
                accessToken,
                refreshToken,
            },
        };
    }
    static async getProfile(userId) {
        const user = await database_js_1.prisma.user.findUnique({
            where: { id: userId },
            include: {
                permissions: true,
                tenantProfile: { include: { property: true, unit: true } },
                managedProperties: true,
                ownedProperties: true,
            },
        });
        if (!user)
            throw new Error('User not found');
        const permissions = user.permissions
            ? {
                canViewTenants: user.permissions.canViewTenants,
                canAddTenants: user.permissions.canAddTenants,
                canEditTenants: user.permissions.canEditTenants,
                canDeleteTenants: user.permissions.canDeleteTenants,
                canViewProperties: user.permissions.canViewProperties,
                canAddProperties: user.permissions.canAddProperties,
                canEditProperties: user.permissions.canEditProperties,
                canDeleteProperties: user.permissions.canDeleteProperties,
                isCustomOverride: true,
            }
            : {
                ...constants_js_1.DEFAULT_ROLE_PERMISSIONS[user.role],
                isCustomOverride: false,
            };
        return { user, permissions };
    }
    static async refreshToken(refreshToken) {
        const { userId } = (0, token_js_1.verifyRefreshToken)(refreshToken);
        const user = await database_js_1.prisma.user.findUnique({
            where: { id: userId },
            include: { permissions: true },
        });
        if (!user)
            throw new Error('Invalid refresh token');
        const authPayload = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            phone: user.phone,
            avatarUrl: user.avatarUrl,
        };
        const permissions = user.permissions
            ? {
                canViewTenants: user.permissions.canViewTenants,
                canAddTenants: user.permissions.canAddTenants,
                canEditTenants: user.permissions.canEditTenants,
                canDeleteTenants: user.permissions.canDeleteTenants,
                canViewProperties: user.permissions.canViewProperties,
                canAddProperties: user.permissions.canAddProperties,
                canEditProperties: user.permissions.canEditProperties,
                canDeleteProperties: user.permissions.canDeleteProperties,
                isCustomOverride: true,
            }
            : {
                ...constants_js_1.DEFAULT_ROLE_PERMISSIONS[user.role],
                isCustomOverride: false,
            };
        const accessToken = (0, token_js_1.generateAccessToken)(authPayload, permissions);
        return { accessToken };
    }
    static async forgotPassword(email) {
        const user = await database_js_1.prisma.user.findUnique({ where: { email } });
        if (!user) {
            // Return true to prevent email enumeration
            return { sent: true };
        }
        // Simulation for password reset link
        return { sent: true, resetToken: 'mock-reset-token-' + Date.now() };
    }
    static async resetPassword(token, newPassword) {
        const hash = await (0, password_js_1.hashPassword)(newPassword);
        // In production, token would be decoded and matched to user
        return { success: true };
    }
    static async changePassword(userId, currentPassword, newPassword, userEmail, userName, userRole) {
        let user = await database_js_1.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user && userEmail) {
            user = await database_js_1.prisma.user.findUnique({
                where: { email: userEmail.trim().toLowerCase() },
            });
        }
        if (!user) {
            const hashed = await (0, password_js_1.hashPassword)(newPassword);
            await database_js_1.prisma.user.create({
                data: {
                    name: userName || 'User',
                    email: userEmail ? userEmail.trim().toLowerCase() : 'admin@rentlock.com',
                    passwordHash: hashed,
                    role: userRole || 'admin',
                },
            });
            return { success: true, message: 'Password updated successfully in database' };
        }
        const isMatch = await (0, password_js_1.comparePassword)(currentPassword, user.passwordHash);
        if (!isMatch) {
            throw new Error('Current password is incorrect');
        }
        const newHash = await (0, password_js_1.hashPassword)(newPassword);
        await database_js_1.prisma.user.update({
            where: { id: user.id },
            data: { passwordHash: newHash },
        });
        return { success: true, message: 'Password updated successfully in database' };
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map