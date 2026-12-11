"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateToken = authenticateToken;
const token_js_1 = require("../utils/token.js");
const response_js_1 = require("../utils/response.js");
const database_js_1 = require("../config/database.js");
const constants_js_1 = require("../config/constants.js");
async function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return (0, response_js_1.sendError)(res, 'Authentication token missing or invalid format', 401, 'AUTH_TOKEN_MISSING');
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = (0, token_js_1.verifyAccessToken)(token);
        req.user = decoded.user;
        // Load fresh effective permissions from database if possible
        try {
            const userWithPerms = await database_js_1.prisma.user.findUnique({
                where: { id: decoded.user.id },
                include: { permissions: true },
            });
            if (userWithPerms) {
                req.user = {
                    id: userWithPerms.id,
                    email: userWithPerms.email,
                    name: userWithPerms.name,
                    role: userWithPerms.role,
                    phone: userWithPerms.phone,
                    avatarUrl: userWithPerms.avatarUrl,
                };
                if (userWithPerms.permissions) {
                    req.permissions = {
                        canViewTenants: userWithPerms.permissions.canViewTenants,
                        canAddTenants: userWithPerms.permissions.canAddTenants,
                        canEditTenants: userWithPerms.permissions.canEditTenants,
                        canDeleteTenants: userWithPerms.permissions.canDeleteTenants,
                        canViewProperties: userWithPerms.permissions.canViewProperties,
                        canAddProperties: userWithPerms.permissions.canAddProperties,
                        canEditProperties: userWithPerms.permissions.canEditProperties,
                        canDeleteProperties: userWithPerms.permissions.canDeleteProperties,
                        isCustomOverride: true,
                    };
                }
                else {
                    const roleDefaults = constants_js_1.DEFAULT_ROLE_PERMISSIONS[userWithPerms.role] || constants_js_1.DEFAULT_ROLE_PERMISSIONS.manager;
                    req.permissions = {
                        ...roleDefaults,
                        isCustomOverride: false,
                    };
                }
            }
            else {
                req.permissions = decoded.permissions || {
                    ...constants_js_1.DEFAULT_ROLE_PERMISSIONS[decoded.user.role],
                    isCustomOverride: false,
                };
            }
        }
        catch {
            // In case database isn't initialized yet, use token payload
            const role = decoded.user.role || 'manager';
            const roleDefaults = constants_js_1.DEFAULT_ROLE_PERMISSIONS[role] || constants_js_1.DEFAULT_ROLE_PERMISSIONS.manager;
            req.permissions = decoded.permissions || {
                ...roleDefaults,
                isCustomOverride: false,
            };
        }
        return next();
    }
    catch (error) {
        return (0, response_js_1.sendError)(res, 'Invalid or expired access token', 401, 'INVALID_TOKEN', error);
    }
}
//# sourceMappingURL=auth.middleware.js.map