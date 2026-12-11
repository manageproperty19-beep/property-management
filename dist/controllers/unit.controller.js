"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitController = void 0;
const unit_service_js_1 = require("../services/unit.service.js");
const response_js_1 = require("../utils/response.js");
class UnitController {
    static async list(req, res, next) {
        try {
            const { items, total, page, limit } = await unit_service_js_1.UnitService.listUnits(req.query);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getById(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return (0, response_js_1.sendError)(res, 'Invalid unit ID', 400);
            }
            const unit = await unit_service_js_1.UnitService.getUnitById(id);
            return (0, response_js_1.sendSuccess)(res, unit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const unit = await unit_service_js_1.UnitService.createUnit(req.body);
            return (0, response_js_1.sendSuccess)(res, unit, 'Unit created successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return (0, response_js_1.sendError)(res, 'Invalid unit ID', 400);
            }
            const unit = await unit_service_js_1.UnitService.updateUnit(id, req.body);
            return (0, response_js_1.sendSuccess)(res, unit, 'Unit updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return (0, response_js_1.sendError)(res, 'Invalid unit ID', 400);
            }
            await unit_service_js_1.UnitService.deleteUnit(id);
            return (0, response_js_1.sendSuccess)(res, { id }, 'Unit deleted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async getTypes(req, res, next) {
        try {
            const types = await unit_service_js_1.UnitService.getUnitTypes();
            return (0, response_js_1.sendSuccess)(res, types);
        }
        catch (error) {
            return next(error);
        }
    }
    static async addType(req, res, next) {
        try {
            const { name } = req.body;
            const types = await unit_service_js_1.UnitService.addUnitType(name);
            return (0, response_js_1.sendSuccess)(res, types, 'Unit type added successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async removeType(req, res, next) {
        try {
            const { name } = req.params;
            const types = await unit_service_js_1.UnitService.removeUnitType(decodeURIComponent(name));
            return (0, response_js_1.sendSuccess)(res, types, 'Unit type removed successfully');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.UnitController = UnitController;
//# sourceMappingURL=unit.controller.js.map