"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const report_controller_js_1 = require("../controllers/report.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
router.get('/summary', report_controller_js_1.ReportController.getSummary);
router.get('/revenue-by-month', report_controller_js_1.ReportController.getRevenueByMonth);
router.get('/occupancy', report_controller_js_1.ReportController.getOccupancy);
router.get('/expenses-by-category', report_controller_js_1.ReportController.getExpensesByCategory);
router.get('/collection-efficiency', report_controller_js_1.ReportController.getCollectionEfficiency);
exports.default = router;
//# sourceMappingURL=report.routes.js.map