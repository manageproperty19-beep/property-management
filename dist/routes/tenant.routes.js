"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tenant_controller_js_1 = require("../controllers/tenant.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const rbac_middleware_js_1 = require("../middlewares/rbac.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const tenant_validator_js_1 = require("../validators/tenant.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
router.get('/', (0, rbac_middleware_js_1.requirePermission)('canViewTenants'), tenant_controller_js_1.TenantController.list);
router.get('/:id', (0, rbac_middleware_js_1.requirePermission)('canViewTenants'), tenant_controller_js_1.TenantController.getById);
router.post('/', (0, rbac_middleware_js_1.requirePermission)('canAddTenants'), (0, validate_middleware_js_1.validateBody)(tenant_validator_js_1.createTenantSchema), tenant_controller_js_1.TenantController.create);
router.put('/:id', (0, rbac_middleware_js_1.requirePermission)('canEditTenants'), (0, validate_middleware_js_1.validateBody)(tenant_validator_js_1.updateTenantSchema), tenant_controller_js_1.TenantController.update);
router.delete('/:id', (0, rbac_middleware_js_1.requirePermission)('canDeleteTenants'), tenant_controller_js_1.TenantController.delete);
exports.default = router;
//# sourceMappingURL=tenant.routes.js.map