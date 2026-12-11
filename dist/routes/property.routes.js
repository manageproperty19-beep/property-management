"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const property_controller_js_1 = require("../controllers/property.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const rbac_middleware_js_1 = require("../middlewares/rbac.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const property_validator_js_1 = require("../validators/property.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
// Portfolio Groups (Placed before /:id)
router.get('/portfolios', property_controller_js_1.PropertyController.listPortfolios);
router.post('/portfolios', property_controller_js_1.PropertyController.createPortfolio);
router.delete('/portfolios/:name', property_controller_js_1.PropertyController.deletePortfolio);
router.get('/', (0, rbac_middleware_js_1.requirePermission)('canViewProperties'), property_controller_js_1.PropertyController.list);
router.get('/:id', (0, rbac_middleware_js_1.requirePermission)('canViewProperties'), property_controller_js_1.PropertyController.getById);
router.post('/', (0, rbac_middleware_js_1.requirePermission)('canAddProperties'), (0, validate_middleware_js_1.validateBody)(property_validator_js_1.createPropertySchema), property_controller_js_1.PropertyController.create);
router.put('/:id', (0, rbac_middleware_js_1.requirePermission)('canEditProperties'), (0, validate_middleware_js_1.validateBody)(property_validator_js_1.updatePropertySchema), property_controller_js_1.PropertyController.update);
router.delete('/:id', (0, rbac_middleware_js_1.requirePermission)('canDeleteProperties'), property_controller_js_1.PropertyController.delete);
// Property Attached Documents
router.post('/:id/documents', property_controller_js_1.PropertyController.uploadDocument);
router.get('/:id/documents', property_controller_js_1.PropertyController.listDocuments);
// Property Payment Methods (Spec Page 9)
router.get('/:id/payment-methods', property_controller_js_1.PropertyController.getPaymentMethods);
router.put('/:id/payment-methods', property_controller_js_1.PropertyController.updatePaymentMethods);
exports.default = router;
//# sourceMappingURL=property.routes.js.map