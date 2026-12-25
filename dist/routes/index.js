"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_js_1 = __importDefault(require("./auth.routes.js"));
const property_routes_js_1 = __importDefault(require("./property.routes.js"));
const unit_routes_js_1 = __importDefault(require("./unit.routes.js"));
const tenant_routes_js_1 = __importDefault(require("./tenant.routes.js"));
const lease_routes_js_1 = __importDefault(require("./lease.routes.js"));
const billing_routes_js_1 = __importDefault(require("./billing.routes.js"));
const expense_routes_js_1 = __importDefault(require("./expense.routes.js"));
const maintenance_routes_js_1 = __importDefault(require("./maintenance.routes.js"));
const operation_routes_js_1 = __importDefault(require("./operation.routes.js"));
const portal_routes_js_1 = __importDefault(require("./portal.routes.js"));
const message_routes_js_1 = __importDefault(require("./message.routes.js"));
const settings_routes_js_1 = __importDefault(require("./settings.routes.js"));
const report_routes_js_1 = __importDefault(require("./report.routes.js"));
const search_routes_js_1 = __importDefault(require("./search.routes.js"));
const upload_routes_js_1 = __importDefault(require("./upload.routes.js"));
const user_controller_js_1 = require("../controllers/user.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const rbac_middleware_js_1 = require("../middlewares/rbac.middleware.js");
const router = (0, express_1.Router)();
// Master API Aggregator under /api/v1
router.use('/auth', auth_routes_js_1.default);
router.use('/properties', property_routes_js_1.default);
router.use('/units', unit_routes_js_1.default);
router.use('/tenants', tenant_routes_js_1.default);
router.use('/leases', lease_routes_js_1.default);
router.use('/invoices', billing_routes_js_1.default);
router.use('/billing', billing_routes_js_1.default);
router.use('/payments', billing_routes_js_1.default);
router.use('/expenses', expense_routes_js_1.default);
router.use('/maintenance', maintenance_routes_js_1.default);
router.use('/operations', operation_routes_js_1.default);
router.use('/portal', portal_routes_js_1.default);
router.use('/messages', message_routes_js_1.default);
router.use('/settings', settings_routes_js_1.default);
router.use('/reports', report_routes_js_1.default);
router.use('/search', search_routes_js_1.default);
router.use('/uploads', upload_routes_js_1.default);
// Owners and Managers Directories
router.get('/owners', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.listOwners);
router.post('/owners', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.createOwner);
router.put('/owners/:id', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.updateOwner);
router.delete('/owners/:id', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.deleteOwner);
router.get('/managers', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.listManagers);
router.post('/managers', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.createManager);
router.put('/managers/:id', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.updateManager);
router.delete('/managers/:id', auth_middleware_js_1.authenticateToken, user_controller_js_1.UserController.deleteManager);
// Admin Users Management (Strictly Admin-Only)
router.get('/admins', auth_middleware_js_1.authenticateToken, (0, rbac_middleware_js_1.requireRole)('admin'), user_controller_js_1.UserController.listAdmins);
router.post('/admins', auth_middleware_js_1.authenticateToken, (0, rbac_middleware_js_1.requireRole)('admin'), user_controller_js_1.UserController.createAdmin);
router.put('/admins/:id', auth_middleware_js_1.authenticateToken, (0, rbac_middleware_js_1.requireRole)('admin'), user_controller_js_1.UserController.updateAdmin);
router.delete('/admins/:id', auth_middleware_js_1.authenticateToken, (0, rbac_middleware_js_1.requireRole)('admin'), user_controller_js_1.UserController.deleteAdmin);
exports.default = router;
//# sourceMappingURL=index.js.map