"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = requireRole;
exports.requirePermission = requirePermission;
const response_js_1 = require("../utils/response.js");
function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            return (0, response_js_1.sendError)(res, 'Authentication required', 401, 'UNAUTHORIZED');
        }
        if (req.user.role === 'admin' || allowedRoles.includes(req.user.role)) {
            return next();
        }
        return (0, response_js_1.sendError)(res, `Access denied. Role '${req.user.role}' is not authorized for this action`, 403, 'FORBIDDEN_ROLE');
    };
}
function requirePermission(permissionKey) {
    return (req, res, next) => {
        if (!req.user) {
            return (0, response_js_1.sendError)(res, 'Authentication required', 401, 'UNAUTHORIZED');
        }
        // Super Admin has full unrestricted override
        if (req.user.role === 'admin') {
            return next();
        }
        const hasPermission = req.permissions && req.permissions[permissionKey];
        if (hasPermission) {
            return next();
        }
        return (0, response_js_1.sendError)(res, `Access denied. You do not possess the required permission '${permissionKey}'`, 403, 'PERMISSION_DENIED');
    };
}
//# sourceMappingURL=rbac.middleware.js.map