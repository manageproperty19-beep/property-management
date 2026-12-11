"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const billing_controller_js_1 = require("../controllers/billing.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const billing_validator_js_1 = require("../validators/billing.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
// Manual Payment Verification & Submissions (Spec Pages 1-8) - Defined BEFORE dynamic /:id
router.get('/submissions', billing_controller_js_1.BillingController.listPaymentSubmissions);
router.post('/submissions', billing_controller_js_1.BillingController.submitPayment);
router.post('/submissions/:id/confirm', billing_controller_js_1.BillingController.confirmPayment);
router.post('/submissions/:id/reject', billing_controller_js_1.BillingController.rejectPayment);
router.post('/submissions/:id/reverse', billing_controller_js_1.BillingController.reversePayment);
router.post('/submissions/:id/undo-rejection', billing_controller_js_1.BillingController.undoRejection);
// Receipts & Audits
router.get('/receipts/all', billing_controller_js_1.BillingController.listReceipts);
router.post('/receipts/:id/reverse', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.reverseReceiptSchema), billing_controller_js_1.BillingController.reverseReceipt);
// General Ledger & Adjustments
router.get('/ledger/rows', billing_controller_js_1.BillingController.getLedger);
router.post('/adjustments', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.createAdjustmentSchema), billing_controller_js_1.BillingController.createAdjustment);
// Security Deposits
router.get('/security-deposits/all', billing_controller_js_1.BillingController.listSecurityDeposits);
router.post('/security-deposits/:id/deduct', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.deductDepositSchema), billing_controller_js_1.BillingController.deductDeposit);
router.post('/security-deposits/:id/refund', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.refundDepositSchema), billing_controller_js_1.BillingController.refundDeposit);
// Invoices
router.get('/', billing_controller_js_1.BillingController.listInvoices);
router.get('/invoices', billing_controller_js_1.BillingController.listInvoices);
router.get('/:id', billing_controller_js_1.BillingController.getInvoiceById);
router.post('/', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.createInvoiceSchema), billing_controller_js_1.BillingController.createInvoice);
router.post('/:id/pay', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.payInvoiceSchema), billing_controller_js_1.BillingController.payInvoice);
router.patch('/:id/void', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.voidInvoiceSchema), billing_controller_js_1.BillingController.voidInvoice);
exports.default = router;
//# sourceMappingURL=billing.routes.js.map