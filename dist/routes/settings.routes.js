"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const settings_controller_js_1 = require("../controllers/settings.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const rbac_middleware_js_1 = require("../middlewares/rbac.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const settings_validator_js_1 = require("../validators/settings.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
// Company & Operating Entity Defaults (accessible to authenticated users)
router.get('/company', settings_controller_js_1.SettingsController.getCompanySettings);
router.put('/company', (0, validate_middleware_js_1.validateBody)(settings_validator_js_1.updateCompanySettingsSchema), settings_controller_js_1.SettingsController.updateCompanySettings);
router.post('/company', (0, validate_middleware_js_1.validateBody)(settings_validator_js_1.updateCompanySettingsSchema), settings_controller_js_1.SettingsController.updateCompanySettings);
router.use((0, rbac_middleware_js_1.requireRole)('admin'));
router.get('/rbac/:email', settings_controller_js_1.SettingsController.getUserRbac);
router.put('/rbac/user/:email', (0, validate_middleware_js_1.validateBody)(settings_validator_js_1.updateRbacSchema), settings_controller_js_1.SettingsController.updateUserRbac);
router.post('/rbac/user/:email/reset', (0, validate_middleware_js_1.validateBody)(settings_validator_js_1.resetRbacSchema), settings_controller_js_1.SettingsController.resetUserRbac);
router.get('/audit-logs', settings_controller_js_1.SettingsController.listAuditLogs);
router.post('/purge-data', settings_controller_js_1.SettingsController.purgeAllData);
exports.default = router;
//# sourceMappingURL=settings.routes.js.map