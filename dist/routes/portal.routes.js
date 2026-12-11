"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const portal_controller_js_1 = require("../controllers/portal.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const portal_validator_js_1 = require("../validators/portal.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
// Owner Portal
router.get('/owner/overview', portal_controller_js_1.PortalController.getOwnerOverview);
router.get('/owner/disbursements', portal_controller_js_1.PortalController.getOwnerDisbursements);
router.get('/owner/documents', portal_controller_js_1.PortalController.getOwnerDocuments);
router.post('/owner/documents/:id/download-log', portal_controller_js_1.PortalController.logOwnerDownload);
// Tenant Portal
router.get('/tenant/balance', portal_controller_js_1.PortalController.getTenantBalance);
router.get('/tenant/submissions', portal_controller_js_1.PortalController.getTenantSubmissions);
router.get('/tenant/receipts', portal_controller_js_1.PortalController.getTenantReceipts);
router.post('/tenant/pay', (0, validate_middleware_js_1.validateBody)(portal_validator_js_1.tenantPaymentSchema), portal_controller_js_1.PortalController.submitTenantPayment);
router.post('/tenant/work-order', (0, validate_middleware_js_1.validateBody)(portal_validator_js_1.tenantWorkOrderSchema), portal_controller_js_1.PortalController.submitTenantWorkOrder);
// Manager Workspace
router.get('/manager/overview', portal_controller_js_1.PortalController.getManagerOverview);
router.get('/manager/schedule', portal_controller_js_1.PortalController.getManagerSchedule);
router.put('/manager/properties/:id/access-notes', (0, validate_middleware_js_1.validateBody)(portal_validator_js_1.updateAccessNotesSchema), portal_controller_js_1.PortalController.updateAccessNotes);
router.post('/manager/tenants/:id/notes', (0, validate_middleware_js_1.validateBody)(portal_validator_js_1.addTenantNoteSchema), portal_controller_js_1.PortalController.addTenantNote);
exports.default = router;
//# sourceMappingURL=portal.routes.js.map