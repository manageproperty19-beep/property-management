"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const lease_controller_js_1 = require("../controllers/lease.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const lease_validator_js_1 = require("../validators/lease.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
router.get('/', lease_controller_js_1.LeaseController.list);
router.get('/:id', lease_controller_js_1.LeaseController.getById);
router.post('/', (0, validate_middleware_js_1.validateBody)(lease_validator_js_1.createLeaseSchema), lease_controller_js_1.LeaseController.draft);
router.put('/:id', lease_controller_js_1.LeaseController.update);
router.delete('/:id', lease_controller_js_1.LeaseController.delete);
router.patch('/:id/sign', (0, validate_middleware_js_1.validateBody)(lease_validator_js_1.signLeaseSchema), lease_controller_js_1.LeaseController.sign);
router.patch('/:id/terminate', (0, validate_middleware_js_1.validateBody)(lease_validator_js_1.terminateLeaseSchema), lease_controller_js_1.LeaseController.terminate);
exports.default = router;
//# sourceMappingURL=lease.routes.js.map