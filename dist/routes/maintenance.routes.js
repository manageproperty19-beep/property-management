"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const maintenance_controller_js_1 = require("../controllers/maintenance.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const rbac_middleware_js_1 = require("../middlewares/rbac.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const maintenance_validator_js_1 = require("../validators/maintenance.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
// Work Orders
router.get('/', maintenance_controller_js_1.MaintenanceController.list);
router.get('/:id', maintenance_controller_js_1.MaintenanceController.getById);
router.post('/', (0, validate_middleware_js_1.validateBody)(maintenance_validator_js_1.createTicketSchema), maintenance_controller_js_1.MaintenanceController.create);
router.patch('/:id/triage', (0, validate_middleware_js_1.validateBody)(maintenance_validator_js_1.triageTicketSchema), maintenance_controller_js_1.MaintenanceController.triage);
router.patch('/:id/approve', (0, rbac_middleware_js_1.requireRole)('admin'), maintenance_controller_js_1.MaintenanceController.approve);
// Preventive Maintenance
router.get('/preventive/all', maintenance_controller_js_1.MaintenanceController.listPreventive);
router.post('/preventive', (0, validate_middleware_js_1.validateBody)(maintenance_validator_js_1.createPreventiveScheduleSchema), maintenance_controller_js_1.MaintenanceController.createPreventive);
router.put('/preventive/:id', maintenance_controller_js_1.MaintenanceController.updatePreventive);
router.delete('/preventive/:id', (0, rbac_middleware_js_1.requireRole)('admin'), maintenance_controller_js_1.MaintenanceController.deletePreventive);
exports.default = router;
//# sourceMappingURL=maintenance.routes.js.map