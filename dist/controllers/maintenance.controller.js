"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceController = void 0;
const maintenance_service_js_1 = require("../services/maintenance.service.js");
const response_js_1 = require("../utils/response.js");
class MaintenanceController {
    static async list(req, res, next) {
        try {
            const { items, total, page, limit } = await maintenance_service_js_1.MaintenanceService.listTickets(req.query, req.user);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getById(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const ticket = await maintenance_service_js_1.MaintenanceService.getTicketById(id);
            return (0, response_js_1.sendSuccess)(res, ticket);
        }
        catch (error) {
            return next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const ticket = await maintenance_service_js_1.MaintenanceService.createTicket(req.body);
            return (0, response_js_1.sendSuccess)(res, ticket, 'Work order ticket created', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async triage(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const ticket = await maintenance_service_js_1.MaintenanceService.triageTicket(id, req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, ticket, 'Work order triaged successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async approve(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            if (!req.user)
                throw new Error('Unauthorized');
            const ticket = await maintenance_service_js_1.MaintenanceService.approveSpending(id, req.user);
            return (0, response_js_1.sendSuccess)(res, ticket, 'Work order spending cap authorized');
        }
        catch (error) {
            return next(error);
        }
    }
    static async listPreventive(req, res, next) {
        try {
            const schedules = await maintenance_service_js_1.MaintenanceService.listPreventiveSchedules(req.query);
            return (0, response_js_1.sendSuccess)(res, schedules);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createPreventive(req, res, next) {
        try {
            const schedule = await maintenance_service_js_1.MaintenanceService.createPreventiveSchedule(req.body);
            return (0, response_js_1.sendSuccess)(res, schedule, 'Preventive schedule created', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updatePreventive(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const schedule = await maintenance_service_js_1.MaintenanceService.updatePreventiveSchedule(id, req.body);
            return (0, response_js_1.sendSuccess)(res, schedule, 'Preventive schedule updated');
        }
        catch (error) {
            return next(error);
        }
    }
    static async deletePreventive(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await maintenance_service_js_1.MaintenanceService.deletePreventiveSchedule(id);
            return (0, response_js_1.sendSuccess)(res, { id }, 'Preventive schedule deleted');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.MaintenanceController = MaintenanceController;
//# sourceMappingURL=maintenance.controller.js.map