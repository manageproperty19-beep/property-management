"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const database_js_1 = require("../config/database.js");
const password_js_1 = require("../utils/password.js");
const response_js_1 = require("../utils/response.js");
const auth_service_js_1 = require("../services/auth.service.js");
class UserController {
    static async listOwners(_req, res, next) {
        try {
            const owners = await database_js_1.prisma.user.findMany({
                where: { role: 'owner' },
                include: {
                    ownedProperties: { select: { id: true, name: true, city: true } },
                },
            });
            const enriched = owners.map((o) => {
                const propNames = (o.ownedProperties || []).map((p) => p.name);
                return {
                    id: o.id,
                    name: o.name,
                    email: o.email,
                    phone: o.phone || '',
                    role: o.role,
                    ownerType: 'Individual',
                    entityName: o.name,
                    mailingAddress: '',
                    distributionMethod: 'Direct Deposit (ACH)',
                    bankAccountMasked: 'Chase (****4821)',
                    properties: propNames,
                    ownedProperties: o.ownedProperties,
                    totalUnits: (o.ownedProperties || []).length,
                    sharePercentage: 100,
                    distributionsYtd: 0,
                    netIncome: 0,
                    status: 'Active',
                    archived: false,
                    hasLogin: true,
                    password: '••••••••',
                    createdAt: o.createdAt,
                };
            });
            return (0, response_js_1.sendSuccess)(res, enriched);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createOwner(req, res, next) {
        try {
            const { name, email, phone, password } = req.body;
            const cleanEmail = (email || '').toLowerCase().trim();
            const existing = cleanEmail ? await database_js_1.prisma.user.findUnique({ where: { email: cleanEmail } }) : null;
            if (!existing && (!password || !String(password).trim())) {
                const err = new Error('Please enter a password.');
                err.statusCode = 400;
                throw err;
            }
            const passwordHash = password && String(password).trim()
                ? await (0, password_js_1.hashPassword)(String(password).trim())
                : existing.passwordHash;
            const user = await database_js_1.prisma.user.upsert({
                where: { email: cleanEmail },
                update: {
                    name: name || undefined,
                    phone: phone || undefined,
                    passwordHash,
                    role: 'owner',
                },
                create: {
                    name,
                    email: cleanEmail,
                    phone,
                    passwordHash,
                    role: 'owner',
                },
            });
            return (0, response_js_1.sendSuccess)(res, user, 'Owner created successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updateOwner(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const { name, email, phone, password } = req.body;
            const dataToUpdate = {};
            if (name)
                dataToUpdate.name = name;
            if (email)
                dataToUpdate.email = email.toLowerCase().trim();
            if (phone !== undefined)
                dataToUpdate.phone = phone;
            if (password && password.trim().length >= 4) {
                dataToUpdate.passwordHash = await (0, password_js_1.hashPassword)(password.trim());
            }
            const updated = await database_js_1.prisma.user.update({
                where: { id },
                data: dataToUpdate,
            });
            return (0, response_js_1.sendSuccess)(res, updated, 'Owner profile updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteOwner(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await database_js_1.prisma.broadcast.deleteMany({ where: { sentByUserId: id } }).catch(() => { });
            await database_js_1.prisma.userPermission.deleteMany({ where: { userId: id } }).catch(() => { });
            await database_js_1.prisma.property.updateMany({ where: { ownerId: id }, data: { ownerId: null } }).catch(() => { });
            await database_js_1.prisma.user.delete({ where: { id } });
            return (0, response_js_1.sendSuccess)(res, { id }, 'Owner deleted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async listManagers(_req, res, next) {
        try {
            const managers = await database_js_1.prisma.user.findMany({
                where: { role: 'manager' },
                include: {
                    managedProperties: { select: { id: true, name: true, city: true } },
                    permissions: true,
                },
            });
            const deactivatedSet = await auth_service_js_1.AuthService.getDeactivatedEmailSet();
            const enriched = managers.map((m) => {
                const isDeactivated = deactivatedSet.has((m.email || '').trim().toLowerCase());
                const propNames = (m.managedProperties || []).map((p) => p.name);
                return {
                    id: m.id,
                    name: m.name,
                    email: m.email,
                    phone: m.phone || '+1 (718) 555-0192',
                    role: m.role,
                    title: 'Senior Property Manager',
                    spendingCap: 1000,
                    spendingLimit: 1000,
                    properties: propNames,
                    managedProperties: m.managedProperties,
                    permissions: m.permissions,
                    employmentType: 'Full-Time',
                    shift: 'Day (8 AM–5 PM)',
                    status: isDeactivated ? 'Deactivated' : 'Active',
                    activeWorkOrders: 0,
                    attendance: 100,
                    rating: 5.0,
                    archived: isDeactivated,
                    createdAt: m.createdAt,
                };
            });
            return (0, response_js_1.sendSuccess)(res, enriched);
        }
        catch (error) {
            return next(error);
        }
    }
    static async syncManagerProperties(managerId, propList) {
        try {
            const normalized = (propList || [])
                .map((p) => {
                if (typeof p === 'object' && p !== null)
                    return String(p.name || p.id || '').trim();
                return String(p || '').trim();
            })
                .filter(Boolean);
            const matchingProps = await database_js_1.prisma.property.findMany({
                where: {
                    OR: [
                        { name: { in: normalized } },
                        { id: { in: normalized.map((n) => parseInt(n, 10)).filter((n) => !isNaN(n)) } },
                    ],
                },
                select: { id: true, name: true },
            });
            const matchingIds = matchingProps.map((p) => p.id);
            // Remove this manager from any properties that are not in the new list
            await database_js_1.prisma.property.updateMany({
                where: {
                    managerId,
                    id: { notIn: matchingIds.length > 0 ? matchingIds : [-1] },
                },
                data: { managerId: null },
            });
            // Assign this manager to all matching properties
            if (matchingIds.length > 0) {
                await database_js_1.prisma.property.updateMany({
                    where: {
                        id: { in: matchingIds },
                    },
                    data: { managerId },
                });
            }
        }
        catch (err) {
            console.warn('[API] syncManagerProperties notice:', err.message);
        }
    }
    static async createManager(req, res, next) {
        try {
            const { name, email, phone, password, properties, assignedProperties } = req.body;
            const cleanEmail = (email || '').toLowerCase().trim();
            const existing = cleanEmail ? await database_js_1.prisma.user.findUnique({ where: { email: cleanEmail } }) : null;
            if (!existing && (!password || !String(password).trim())) {
                const err = new Error('Please enter a password.');
                err.statusCode = 400;
                throw err;
            }
            const passwordHash = password && String(password).trim()
                ? await (0, password_js_1.hashPassword)(String(password).trim())
                : existing.passwordHash;
            const user = await database_js_1.prisma.user.upsert({
                where: { email: cleanEmail },
                update: {
                    name: name || undefined,
                    phone: phone || undefined,
                    passwordHash,
                    role: 'manager',
                },
                create: {
                    name,
                    email: cleanEmail,
                    phone,
                    passwordHash,
                    role: 'manager',
                },
            });
            const propList = assignedProperties || properties;
            if (Array.isArray(propList)) {
                await UserController.syncManagerProperties(user.id, propList);
            }
            return (0, response_js_1.sendSuccess)(res, user, 'Manager registered successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updateManager(req, res, next) {
        try {
            const rawId = req.params.id;
            const numericId = parseInt(rawId, 10);
            const { name, email, phone, password, properties, assignedProperties } = req.body;
            const cleanEmail = email ? email.toLowerCase().trim() : undefined;
            let user = null;
            if (!isNaN(numericId)) {
                user = await database_js_1.prisma.user.findUnique({ where: { id: numericId } });
            }
            if (!user && cleanEmail) {
                user = await database_js_1.prisma.user.findUnique({ where: { email: cleanEmail } });
            }
            const dataToUpdate = {};
            if (name)
                dataToUpdate.name = name;
            if (cleanEmail)
                dataToUpdate.email = cleanEmail;
            if (phone)
                dataToUpdate.phone = phone;
            if (password && String(password).trim()) {
                dataToUpdate.passwordHash = await (0, password_js_1.hashPassword)(String(password).trim());
            }
            if (user) {
                user = await database_js_1.prisma.user.update({
                    where: { id: user.id },
                    data: dataToUpdate,
                });
            }
            else if (cleanEmail) {
                if (!password || !String(password).trim()) {
                    const err = new Error('Please enter a password.');
                    err.statusCode = 400;
                    throw err;
                }
                user = await database_js_1.prisma.user.create({
                    data: {
                        name: name || 'Property Manager',
                        email: cleanEmail,
                        phone: phone || undefined,
                        passwordHash: await (0, password_js_1.hashPassword)(String(password).trim()),
                        role: 'manager',
                    },
                });
            }
            const propList = assignedProperties || properties;
            if (user && Array.isArray(propList)) {
                await UserController.syncManagerProperties(user.id, propList);
            }
            if (req.body.archived === true || req.body.status === 'Archived' || req.body.status === 'Deactivated') {
                const targetEmail = cleanEmail || user?.email;
                if (targetEmail)
                    await auth_service_js_1.AuthService.deactivateUser(targetEmail);
            }
            else if (req.body.archived === false || req.body.status === 'Active') {
                const targetEmail = cleanEmail || user?.email;
                if (targetEmail)
                    await auth_service_js_1.AuthService.activateUser(targetEmail);
            }
            return (0, response_js_1.sendSuccess)(res, user, 'Manager updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteManager(req, res, next) {
        try {
            const rawId = req.params.id;
            const numericId = parseInt(rawId, 10);
            const queryEmail = req.query.email ? String(req.query.email).toLowerCase().trim() : undefined;
            let targetUser = null;
            if (!isNaN(numericId) && numericId > 0) {
                targetUser = await database_js_1.prisma.user.findUnique({ where: { id: numericId } });
            }
            if (!targetUser && queryEmail) {
                targetUser = await database_js_1.prisma.user.findUnique({ where: { email: queryEmail } });
            }
            const userId = targetUser?.id || (!isNaN(numericId) && numericId > 0 ? numericId : null);
            if (userId) {
                // Safe dissociation: unassign properties managed by this manager rather than deleting them
                await database_js_1.prisma.property.updateMany({
                    where: { managerId: userId },
                    data: { managerId: null },
                }).catch(() => { });
                await database_js_1.prisma.userPermission.deleteMany({ where: { userId } }).catch(() => { });
                await database_js_1.prisma.broadcast.deleteMany({ where: { sentByUserId: userId } }).catch(() => { });
                if (targetUser) {
                    await database_js_1.prisma.user.delete({ where: { id: userId } }).catch(() => { });
                }
            }
            const emailToClear = targetUser?.email || queryEmail;
            if (emailToClear) {
                await auth_service_js_1.AuthService.activateUser(emailToClear);
            }
            return (0, response_js_1.sendSuccess)(res, { id: userId }, 'Manager deleted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.UserController = UserController;
//# sourceMappingURL=user.controller.js.map