"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OperationController = void 0;
const operation_service_js_1 = require("../services/operation.service.js");
const response_js_1 = require("../utils/response.js");
class OperationController {
    // Vendors
    static async listVendors(req, res, next) {
        try {
            const vendors = await operation_service_js_1.OperationService.listVendors();
            return (0, response_js_1.sendSuccess)(res, vendors);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createVendor(req, res, next) {
        try {
            const vendor = await operation_service_js_1.OperationService.createVendor(req.body);
            return (0, response_js_1.sendSuccess)(res, vendor, 'Vendor added successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updateVendor(req, res, next) {
        try {
            const rawId = req.params.id;
            const digits = String(rawId).replace(/\D/g, '');
            const id = digits ? parseInt(digits, 10) : parseInt(rawId, 10);
            const vendor = await operation_service_js_1.OperationService.updateVendor(id, req.body);
            return (0, response_js_1.sendSuccess)(res, vendor, 'Vendor updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteVendor(req, res, next) {
        try {
            const rawId = req.params.id;
            const digits = String(rawId).replace(/\D/g, '');
            const id = digits ? parseInt(digits, 10) : parseInt(rawId, 10);
            await operation_service_js_1.OperationService.deleteVendor(id);
            return (0, response_js_1.sendSuccess)(res, { id: rawId }, 'Vendor removed successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async disburseVendor(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const result = await operation_service_js_1.OperationService.disburseVendor(id, req.body.amount, req.body.memo);
            return (0, response_js_1.sendSuccess)(res, result, 'Vendor disbursement authorized');
        }
        catch (error) {
            return next(error);
        }
    }
    // Service Categories
    static async listServiceCategories(req, res, next) {
        try {
            const categories = await operation_service_js_1.OperationService.listServiceCategories();
            return (0, response_js_1.sendSuccess)(res, categories);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createServiceCategory(req, res, next) {
        try {
            const category = await operation_service_js_1.OperationService.createServiceCategory(req.body.name);
            return (0, response_js_1.sendSuccess)(res, category, 'Service category created successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteServiceCategory(req, res, next) {
        try {
            const result = await operation_service_js_1.OperationService.deleteServiceCategory(req.params.id);
            return (0, response_js_1.sendSuccess)(res, result, 'Service category removed successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    // Staff Departments
    static async listDepartments(req, res, next) {
        try {
            const departments = await operation_service_js_1.OperationService.listDepartments();
            return (0, response_js_1.sendSuccess)(res, departments);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createDepartment(req, res, next) {
        try {
            const department = await operation_service_js_1.OperationService.createDepartment(req.body.name);
            return (0, response_js_1.sendSuccess)(res, department, 'Department created successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteDepartment(req, res, next) {
        try {
            const result = await operation_service_js_1.OperationService.deleteDepartment(req.params.id);
            return (0, response_js_1.sendSuccess)(res, result, 'Department removed successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    // Parking
    static async listParking(req, res, next) {
        try {
            const stalls = await operation_service_js_1.OperationService.listParkingStalls(req.query);
            return (0, response_js_1.sendSuccess)(res, stalls);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createParking(req, res, next) {
        try {
            const stall = await operation_service_js_1.OperationService.createParkingStall(req.body);
            return (0, response_js_1.sendSuccess)(res, stall, 'Parking stall created', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async assignParking(req, res, next) {
        try {
            const rawId = req.params.id;
            const digits = String(rawId).replace(/\D/g, '');
            const id = digits ? parseInt(digits, 10) : parseInt(rawId, 10);
            const { tenantId, vehiclePlate, ...extraData } = req.body;
            const stall = await operation_service_js_1.OperationService.assignParkingStall(id, tenantId, vehiclePlate, extraData);
            return (0, response_js_1.sendSuccess)(res, stall, 'Parking stall assigned to resident');
        }
        catch (error) {
            return next(error);
        }
    }
    static async vacateParking(req, res, next) {
        try {
            const rawId = req.params.id;
            const digits = String(rawId).replace(/\D/g, '');
            const id = digits ? parseInt(digits, 10) : parseInt(rawId, 10);
            const stall = await operation_service_js_1.OperationService.vacateParkingStall(id);
            return (0, response_js_1.sendSuccess)(res, stall, 'Parking stall marked vacant');
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteParking(req, res, next) {
        try {
            const rawId = req.params.id;
            const digits = String(rawId).replace(/\D/g, '');
            const id = digits ? parseInt(digits, 10) : parseInt(rawId, 10);
            await operation_service_js_1.OperationService.deleteParkingStall(id);
            return (0, response_js_1.sendSuccess)(res, { id: rawId }, 'Parking stall deleted');
        }
        catch (error) {
            return next(error);
        }
    }
    // Visitors
    static async listVisitors(req, res, next) {
        try {
            const visitors = await operation_service_js_1.OperationService.listVisitors(req.query);
            return (0, response_js_1.sendSuccess)(res, visitors);
        }
        catch (error) {
            return next(error);
        }
    }
    static async issueVisitorPass(req, res, next) {
        try {
            const pass = await operation_service_js_1.OperationService.issueVisitorPass(req.body);
            return (0, response_js_1.sendSuccess)(res, pass, 'Digital visitor pass generated', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async checkoutVisitor(req, res, next) {
        try {
            const id = req.params.id;
            const pass = await operation_service_js_1.OperationService.checkoutVisitor(id);
            return (0, response_js_1.sendSuccess)(res, pass, 'Visitor marked checked out');
        }
        catch (error) {
            return next(error);
        }
    }
    // Staff
    static async listStaff(req, res, next) {
        try {
            const staff = await operation_service_js_1.OperationService.listStaff(req.query);
            return (0, response_js_1.sendSuccess)(res, staff);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createStaff(req, res, next) {
        try {
            const staff = await operation_service_js_1.OperationService.createStaff(req.body);
            return (0, response_js_1.sendSuccess)(res, staff, 'Staff member added', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async updateStaff(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const staff = await operation_service_js_1.OperationService.updateStaff(id, req.body);
            return (0, response_js_1.sendSuccess)(res, staff, 'Staff member updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async toggleStaffShift(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const staff = await operation_service_js_1.OperationService.toggleStaffShift(id, req.body.shiftStatus);
            return (0, response_js_1.sendSuccess)(res, staff, `Staff shift toggled to ${req.body.shiftStatus}`);
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteStaff(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await operation_service_js_1.OperationService.deleteStaff(id);
            return (0, response_js_1.sendSuccess)(res, { id }, 'Staff record removed');
        }
        catch (error) {
            return next(error);
        }
    }
    // Broadcasts
    static async listBroadcasts(req, res, next) {
        try {
            const broadcasts = await operation_service_js_1.OperationService.listBroadcasts(req.query);
            return (0, response_js_1.sendSuccess)(res, broadcasts);
        }
        catch (error) {
            return next(error);
        }
    }
    static async publishBroadcast(req, res, next) {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const broadcast = await operation_service_js_1.OperationService.publishBroadcast(req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, broadcast, 'Building announcement broadcast published', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async deleteBroadcast(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await operation_service_js_1.OperationService.deleteBroadcast(id);
            return (0, response_js_1.sendSuccess)(res, { id }, 'Broadcast announcement removed');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.OperationController = OperationController;
//# sourceMappingURL=operation.controller.js.map