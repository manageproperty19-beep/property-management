"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaseController = void 0;
const lease_service_js_1 = require("../services/lease.service.js");
const response_js_1 = require("../utils/response.js");
class LeaseController {
    static async list(req, res, next) {
        try {
            const { items, total, page, limit } = await lease_service_js_1.LeaseService.listLeases(req.query);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getById(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const lease = await lease_service_js_1.LeaseService.getLeaseById(id);
            return (0, response_js_1.sendSuccess)(res, lease);
        }
        catch (error) {
            return next(error);
        }
    }
    static async draft(req, res, next) {
        try {
            const lease = await lease_service_js_1.LeaseService.draftLease(req.body);
            return (0, response_js_1.sendSuccess)(res, lease, 'Lease drafted successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const lease = await lease_service_js_1.LeaseService.updateLease(id, req.body);
            return (0, response_js_1.sendSuccess)(res, lease, 'Lease updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await lease_service_js_1.LeaseService.deleteLease(id);
            return (0, response_js_1.sendSuccess)(res, null, 'Lease deleted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async sign(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const { signatureData, legalName } = req.body;
            const lease = await lease_service_js_1.LeaseService.signLease(id, signatureData, legalName);
            return (0, response_js_1.sendSuccess)(res, lease, 'Lease executed and countersigned successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async terminate(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const { terminationDate, reason } = req.body;
            const lease = await lease_service_js_1.LeaseService.terminateLease(id, terminationDate, reason);
            return (0, response_js_1.sendSuccess)(res, lease, 'Lease terminated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.LeaseController = LeaseController;
//# sourceMappingURL=lease.controller.js.map