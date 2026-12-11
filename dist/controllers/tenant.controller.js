"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantController = void 0;
const tenant_service_js_1 = require("../services/tenant.service.js");
const response_js_1 = require("../utils/response.js");
class TenantController {
    static async list(req, res, next) {
        try {
            const { items, total, page, limit } = await tenant_service_js_1.TenantService.listTenants(req.query, req.user);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getById(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const tenant = await tenant_service_js_1.TenantService.getTenantById(id);
            return (0, response_js_1.sendSuccess)(res, tenant);
        }
        catch (error) {
            return next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const tenant = await tenant_service_js_1.TenantService.createTenant(req.body);
            return (0, response_js_1.sendSuccess)(res, tenant, 'Tenant onboarded successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const tenant = await tenant_service_js_1.TenantService.updateTenant(id, req.body);
            return (0, response_js_1.sendSuccess)(res, tenant, 'Tenant updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await tenant_service_js_1.TenantService.deleteTenant(id, req.user?.name);
            return (0, response_js_1.sendSuccess)(res, { id }, 'Tenant deleted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.TenantController = TenantController;
//# sourceMappingURL=tenant.controller.js.map