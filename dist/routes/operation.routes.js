"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const operation_controller_js_1 = require("../controllers/operation.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const operation_validator_js_1 = require("../validators/operation.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
// Vendors
router.get('/vendors', operation_controller_js_1.OperationController.listVendors);
router.post('/vendors', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.createVendorSchema), operation_controller_js_1.OperationController.createVendor);
router.put('/vendors/:id', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.updateVendorSchema), operation_controller_js_1.OperationController.updateVendor);
router.delete('/vendors/:id', operation_controller_js_1.OperationController.deleteVendor);
router.post('/vendors/:id/pay', operation_controller_js_1.OperationController.disburseVendor);
// Service Categories
router.get('/service-categories', operation_controller_js_1.OperationController.listServiceCategories);
router.post('/service-categories', operation_controller_js_1.OperationController.createServiceCategory);
router.delete('/service-categories/:id', operation_controller_js_1.OperationController.deleteServiceCategory);
// Parking
router.get('/parking', operation_controller_js_1.OperationController.listParking);
router.post('/parking', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.createParkingStallSchema), operation_controller_js_1.OperationController.createParking);
router.patch('/parking/:id/assign', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.assignParkingStallSchema), operation_controller_js_1.OperationController.assignParking);
router.patch('/parking/:id/vacate', operation_controller_js_1.OperationController.vacateParking);
router.delete('/parking/:id', operation_controller_js_1.OperationController.deleteParking);
// Visitors
router.get('/visitors', operation_controller_js_1.OperationController.listVisitors);
router.post('/visitors', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.createVisitorPassSchema), operation_controller_js_1.OperationController.issueVisitorPass);
router.patch('/visitors/:id/checkout', operation_controller_js_1.OperationController.checkoutVisitor);
// Staff
router.get('/departments', operation_controller_js_1.OperationController.listDepartments);
router.post('/departments', operation_controller_js_1.OperationController.createDepartment);
router.delete('/departments/:id', operation_controller_js_1.OperationController.deleteDepartment);
router.get('/staff', operation_controller_js_1.OperationController.listStaff);
router.post('/staff', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.createStaffSchema), operation_controller_js_1.OperationController.createStaff);
router.put('/staff/:id', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.updateStaffSchema), operation_controller_js_1.OperationController.updateStaff);
router.patch('/staff/:id', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.updateStaffSchema), operation_controller_js_1.OperationController.updateStaff);
router.patch('/staff/:id/shift', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.toggleShiftSchema), operation_controller_js_1.OperationController.toggleStaffShift);
router.delete('/staff/:id', operation_controller_js_1.OperationController.deleteStaff);
// Communications
router.get('/communications', operation_controller_js_1.OperationController.listBroadcasts);
router.post('/communications', (0, validate_middleware_js_1.validateBody)(operation_validator_js_1.createBroadcastSchema), operation_controller_js_1.OperationController.publishBroadcast);
router.delete('/communications/:id', operation_controller_js_1.OperationController.deleteBroadcast);
exports.default = router;
//# sourceMappingURL=operation.routes.js.map