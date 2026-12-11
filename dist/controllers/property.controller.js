"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertyController = void 0;
const property_service_js_1 = require("../services/property.service.js");
const response_js_1 = require("../utils/response.js");
class PropertyController {
    static async list(req, res, next) {
        try {
            const { items, total, page, limit } = await property_service_js_1.PropertyService.listProperties(req.query, req.user);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getById(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const property = await property_service_js_1.PropertyService.getPropertyById(id);
            return (0, response_js_1.sendSuccess)(res, property);
        }
        catch (error) {
            return next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const property = await property_service_js_1.PropertyService.createProperty(req.body);
            return (0, response_js_1.sendSuccess)(res, property, 'Property created successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const property = await property_service_js_1.PropertyService.updateProperty(id, req.body);
            return (0, response_js_1.sendSuccess)(res, property, 'Property updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await property_service_js_1.PropertyService.deleteProperty(id);
            return (0, response_js_1.sendSuccess)(res, { id }, 'Property deleted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async uploadDocument(req, res, next) {
        try {
            const propertyId = parseInt(req.params.id, 10);
            const doc = await property_service_js_1.PropertyService.uploadDocument(propertyId, {
                name: req.body.name || 'Building_Document.pdf',
                category: req.body.category || 'General',
                fileUrl: req.body.fileUrl || 'https://storage.rentlock.com/docs/sample.pdf',
                uploadedBy: req.user?.name || 'Staff',
            });
            return (0, response_js_1.sendSuccess)(res, doc, 'Document uploaded successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async listDocuments(req, res, next) {
        try {
            const propertyId = parseInt(req.params.id, 10);
            const docs = await property_service_js_1.PropertyService.listDocuments(propertyId);
            return (0, response_js_1.sendSuccess)(res, docs);
        }
        catch (error) {
            return next(error);
        }
    }
    // Portfolio Groups
    static async listPortfolios(req, res, next) {
        try {
            const portfolios = await property_service_js_1.PropertyService.listPortfolios();
            return (0, response_js_1.sendSuccess)(res, portfolios);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createPortfolio(req, res, next) {
        try {
            const result = await property_service_js_1.PropertyService.createPortfolio(req.body.name);
            return (0, response_js_1.sendSuccess)(res, result, 'Portfolio group created successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async deletePortfolio(req, res, next) {
        try {
            const result = await property_service_js_1.PropertyService.deletePortfolio(req.params.name);
            return (0, response_js_1.sendSuccess)(res, result, 'Portfolio group removed successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async getPaymentMethods(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const methods = await property_service_js_1.PropertyService.getPropertyPaymentMethods(id);
            return (0, response_js_1.sendSuccess)(res, methods);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updatePaymentMethods(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const methods = await property_service_js_1.PropertyService.updatePropertyPaymentMethods(id, req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, methods, 'Property payment methods updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.PropertyController = PropertyController;
//# sourceMappingURL=property.controller.js.map