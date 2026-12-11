"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpenseController = void 0;
const expense_service_js_1 = require("../services/expense.service.js");
const response_js_1 = require("../utils/response.js");
class ExpenseController {
    static async list(req, res, next) {
        try {
            const { items, total, page, limit } = await expense_service_js_1.ExpenseService.listExpenses(req.query, req.user);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async create(req, res, next) {
        try {
            const expense = await expense_service_js_1.ExpenseService.createExpense(req.body);
            return (0, response_js_1.sendSuccess)(res, expense, 'Expense recorded successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const expense = await expense_service_js_1.ExpenseService.updateExpense(id, req.body);
            return (0, response_js_1.sendSuccess)(res, expense, 'Expense updated successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async delete(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            await expense_service_js_1.ExpenseService.deleteExpense(id);
            return (0, response_js_1.sendSuccess)(res, { id }, 'Expense deleted successfully');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.ExpenseController = ExpenseController;
//# sourceMappingURL=expense.controller.js.map