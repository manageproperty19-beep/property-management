"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsController = void 0;
const settings_service_js_1 = require("../services/settings.service.js");
const response_js_1 = require("../utils/response.js");
class SettingsController {
    static async getUserRbac(req, res, next) {
        try {
            const email = req.params.email;
            const rbac = await settings_service_js_1.SettingsService.getUserRbac(email);
            return (0, response_js_1.sendSuccess)(res, rbac);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updateUserRbac(req, res, next) {
        try {
            const email = req.params.email;
            const { permissions, reason } = req.body;
            if (!req.user)
                throw new Error('Unauthorized');
            const updated = await settings_service_js_1.SettingsService.updateUserRbac(email, permissions, reason, req.user);
            return (0, response_js_1.sendSuccess)(res, updated, 'User RBAC permissions override saved');
        }
        catch (error) {
            return next(error);
        }
    }
    static async resetUserRbac(req, res, next) {
        try {
            const email = req.params.email;
            const { reason } = req.body;
            if (!req.user)
                throw new Error('Unauthorized');
            const result = await settings_service_js_1.SettingsService.resetUserRbac(email, reason, req.user);
            return (0, response_js_1.sendSuccess)(res, result);
        }
        catch (error) {
            return next(error);
        }
    }
    static async listAuditLogs(req, res, next) {
        try {
            const { items, total, page, limit } = await settings_service_js_1.SettingsService.listAuditLogs(req.query);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async purgeAllData(req, res, next) {
        try {
            if (!req.user || req.user.role !== 'admin')
                throw new Error('Unauthorized: Admin access required');
            const result = await settings_service_js_1.SettingsService.purgeAllData();
            return (0, response_js_1.sendSuccess)(res, result, 'All operational data and non-admin accounts purged successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async getCompanySettings(_req, res, next) {
        try {
            const data = await settings_service_js_1.SettingsService.getCompanySettings();
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updateCompanySettings(req, res, next) {
        try {
            const data = await settings_service_js_1.SettingsService.updateCompanySettings(req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, data, 'Company defaults updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.SettingsController = SettingsController;
//# sourceMappingURL=settings.controller.js.map