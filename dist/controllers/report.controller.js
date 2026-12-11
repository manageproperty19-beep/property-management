"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportController = void 0;
const report_service_js_1 = require("../services/report.service.js");
const response_js_1 = require("../utils/response.js");
class ReportController {
    static async getSummary(req, res, next) {
        try {
            const propertyId = req.query.propertyId ? Number(req.query.propertyId) : undefined;
            const summary = await report_service_js_1.ReportService.getSummary(propertyId);
            return (0, response_js_1.sendSuccess)(res, summary);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getRevenueByMonth(req, res, next) {
        try {
            const propertyId = req.query.propertyId ? Number(req.query.propertyId) : undefined;
            const data = await report_service_js_1.ReportService.getRevenueByMonth(propertyId);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getOccupancy(req, res, next) {
        try {
            const data = await report_service_js_1.ReportService.getOccupancy();
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getExpensesByCategory(req, res, next) {
        try {
            const propertyId = req.query.propertyId ? Number(req.query.propertyId) : undefined;
            const data = await report_service_js_1.ReportService.getExpensesByCategory(propertyId);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getCollectionEfficiency(req, res, next) {
        try {
            const data = await report_service_js_1.ReportService.getCollectionEfficiency();
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.ReportController = ReportController;
//# sourceMappingURL=report.controller.js.map