"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const expense_controller_js_1 = require("../controllers/expense.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const billing_validator_js_1 = require("../validators/billing.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
router.get('/', expense_controller_js_1.ExpenseController.list);
router.post('/', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.createExpenseSchema), expense_controller_js_1.ExpenseController.create);
router.put('/:id', (0, validate_middleware_js_1.validateBody)(billing_validator_js_1.updateExpenseSchema), expense_controller_js_1.ExpenseController.update);
router.delete('/:id', expense_controller_js_1.ExpenseController.delete);
exports.default = router;
//# sourceMappingURL=expense.routes.js.map