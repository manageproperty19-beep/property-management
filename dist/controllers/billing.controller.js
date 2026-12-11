"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingController = void 0;
const billing_service_js_1 = require("../services/billing.service.js");
const response_js_1 = require("../utils/response.js");
class BillingController {
    static async listInvoices(req, res, next) {
        try {
            const { items, total, page, limit } = await billing_service_js_1.BillingService.listInvoices(req.query);
            return (0, response_js_1.sendPaginated)(res, items, total, page, limit);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getInvoiceById(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return (0, response_js_1.sendError)(res, 'Invalid invoice ID', 400);
            }
            const invoice = await billing_service_js_1.BillingService.getInvoiceById(id);
            return (0, response_js_1.sendSuccess)(res, invoice);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createInvoice(req, res, next) {
        try {
            const invoice = await billing_service_js_1.BillingService.createInvoice(req.body);
            return (0, response_js_1.sendSuccess)(res, invoice, 'Invoice issued successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async payInvoice(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const result = await billing_service_js_1.BillingService.payInvoice(id, req.body);
            return (0, response_js_1.sendSuccess)(res, result, 'Payment recorded successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async voidInvoice(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const invoice = await billing_service_js_1.BillingService.voidInvoice(id, req.body.voidReason);
            return (0, response_js_1.sendSuccess)(res, invoice, 'Invoice voided successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async listReceipts(req, res, next) {
        try {
            const receipts = await billing_service_js_1.BillingService.listReceipts(req.query);
            return (0, response_js_1.sendSuccess)(res, receipts);
        }
        catch (error) {
            return next(error);
        }
    }
    static async reverseReceipt(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const result = await billing_service_js_1.BillingService.reverseReceipt(id, req.body.reason);
            return (0, response_js_1.sendSuccess)(res, result, 'Receipt successfully reversed');
        }
        catch (error) {
            return next(error);
        }
    }
    static async getLedger(req, res, next) {
        try {
            const rows = await billing_service_js_1.BillingService.getLedger(req.query);
            return (0, response_js_1.sendSuccess)(res, rows);
        }
        catch (error) {
            return next(error);
        }
    }
    static async createAdjustment(req, res, next) {
        try {
            const adjustment = await billing_service_js_1.BillingService.createAdjustment(req.body);
            return (0, response_js_1.sendSuccess)(res, adjustment, 'Ledger adjustment posted successfully', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async listSecurityDeposits(req, res, next) {
        try {
            const deposits = await billing_service_js_1.BillingService.listSecurityDeposits(req.query);
            return (0, response_js_1.sendSuccess)(res, deposits);
        }
        catch (error) {
            return next(error);
        }
    }
    static async deductDeposit(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const deposit = await billing_service_js_1.BillingService.deductDeposit(id, req.body);
            return (0, response_js_1.sendSuccess)(res, deposit, 'Deposit itemized deductions saved');
        }
        catch (error) {
            return next(error);
        }
    }
    static async refundDeposit(req, res, next) {
        try {
            const id = parseInt(req.params.id, 10);
            const deposit = await billing_service_js_1.BillingService.refundDeposit(id, req.body);
            return (0, response_js_1.sendSuccess)(res, deposit, 'Deposit refund released successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    // -------------------- PAYMENT SUBMISSIONS & VERIFICATIONS --------------------
    static async listPaymentSubmissions(req, res, next) {
        try {
            const list = await billing_service_js_1.BillingService.listPaymentSubmissions(req.query);
            return (0, response_js_1.sendSuccess)(res, list);
        }
        catch (error) {
            return next(error);
        }
    }
    static async submitPayment(req, res, next) {
        try {
            const submission = await billing_service_js_1.BillingService.submitPayment(req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, submission, 'Payment submitted successfully. Awaiting verification.', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async confirmPayment(req, res, next) {
        try {
            const paymentId = req.params.id;
            const result = await billing_service_js_1.BillingService.confirmPayment(paymentId, req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, result, 'Payment confirmed successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async rejectPayment(req, res, next) {
        try {
            const paymentId = req.params.id;
            const result = await billing_service_js_1.BillingService.rejectPayment(paymentId, req.body.reason, req.user);
            return (0, response_js_1.sendSuccess)(res, result, 'Payment rejected');
        }
        catch (error) {
            return next(error);
        }
    }
    static async reversePayment(req, res, next) {
        try {
            const paymentId = req.params.id;
            const result = await billing_service_js_1.BillingService.reversePayment(paymentId, req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, result, 'Payment reversed successfully');
        }
        catch (error) {
            return next(error);
        }
    }
    static async undoRejection(req, res, next) {
        try {
            const paymentId = req.params.id;
            const result = await billing_service_js_1.BillingService.undoRejection(paymentId, req.user);
            return (0, response_js_1.sendSuccess)(res, result, 'Payment rejection undone');
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.BillingController = BillingController;
//# sourceMappingURL=billing.controller.js.map