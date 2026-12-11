"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortalController = void 0;
const portal_service_js_1 = require("../services/portal.service.js");
const response_js_1 = require("../utils/response.js");
class PortalController {
    // Owner
    static async getOwnerOverview(req, res, next) {
        try {
            const ownerId = req.user?.id || 2;
            const data = await portal_service_js_1.PortalService.getOwnerOverview(ownerId, req.user);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getOwnerDisbursements(req, res, next) {
        try {
            const ownerId = req.user?.id || 2;
            const data = await portal_service_js_1.PortalService.getOwnerDisbursements(ownerId);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getOwnerDocuments(req, res, next) {
        try {
            const ownerId = req.user?.id || 2;
            const data = await portal_service_js_1.PortalService.getOwnerDocuments(ownerId);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async logOwnerDownload(req, res, next) {
        try {
            const docId = req.params.id;
            const actorName = req.user?.name || 'Claire Bennett';
            await portal_service_js_1.PortalService.logDocumentDownload(docId, actorName);
            return (0, response_js_1.sendSuccess)(res, { recorded: true }, 'Download audit recorded');
        }
        catch (error) {
            return next(error);
        }
    }
    // Tenant
    static async getTenantBalance(req, res, next) {
        try {
            const userPayload = (req.user?.role === 'admin' && req.query.email)
                ? { email: req.query.email }
                : (req.user || req.query);
            const data = await portal_service_js_1.PortalService.getTenantBalance(userPayload);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getTenantSubmissions(req, res, next) {
        try {
            const userPayload = (req.user?.role === 'admin' && req.query.email)
                ? { email: req.query.email }
                : (req.user || req.query);
            const list = await portal_service_js_1.PortalService.getTenantSubmissions(userPayload);
            return (0, response_js_1.sendSuccess)(res, list);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getTenantReceipts(req, res, next) {
        try {
            const userPayload = (req.user?.role === 'admin' && req.query.email)
                ? { email: req.query.email }
                : (req.user || req.query);
            const list = await portal_service_js_1.PortalService.getTenantReceipts(userPayload);
            return (0, response_js_1.sendSuccess)(res, list);
        }
        catch (error) {
            return next(error);
        }
    }
    static async submitTenantPayment(req, res, next) {
        try {
            const userPayload = req.user || req.body;
            const result = await portal_service_js_1.PortalService.submitTenantPayment(req.body, userPayload);
            return (0, response_js_1.sendSuccess)(res, result, 'Rent payment posted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async submitTenantWorkOrder(req, res, next) {
        try {
            const userPayload = req.user || req.body;
            const ticket = await portal_service_js_1.PortalService.submitTenantWorkOrder(req.body, userPayload);
            return (0, response_js_1.sendSuccess)(res, ticket, 'Maintenance request submitted', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    // Manager
    static async getManagerOverview(req, res, next) {
        try {
            const managerId = req.user?.id || 3;
            const data = await portal_service_js_1.PortalService.getManagerOverview(managerId);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getManagerSchedule(req, res, next) {
        try {
            const managerId = req.user?.id || 3;
            const data = await portal_service_js_1.PortalService.getManagerSchedule(managerId);
            return (0, response_js_1.sendSuccess)(res, data);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updateAccessNotes(req, res, next) {
        try {
            const propertyId = parseInt(req.params.id, 10);
            const updated = await portal_service_js_1.PortalService.updatePropertyAccessNotes(propertyId, req.body.accessNotes);
            return (0, response_js_1.sendSuccess)(res, updated, 'Property access instructions updated');
        }
        catch (error) {
            return next(error);
        }
    }
    static async addTenantNote(req, res, next) {
        try {
            const tenantId = parseInt(req.params.id, 10);
            const updated = await portal_service_js_1.PortalService.addTenantPrivateNote(tenantId, req.body.noteText);
            return (0, response_js_1.sendSuccess)(res, updated, 'Private resident note appended');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.PortalController = PortalController;
//# sourceMappingURL=portal.controller.js.map