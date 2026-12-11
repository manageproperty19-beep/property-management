"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_js_1 = require("../controllers/auth.controller.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const auth_validator_js_1 = require("../validators/auth.validator.js");
const router = (0, express_1.Router)();
router.post('/login', (0, validate_middleware_js_1.validateBody)(auth_validator_js_1.loginSchema), auth_controller_js_1.AuthController.login);
router.get('/me', auth_middleware_js_1.authenticateToken, auth_controller_js_1.AuthController.getProfile);
router.post('/logout', auth_controller_js_1.AuthController.logout);
router.post('/refresh-token', (0, validate_middleware_js_1.validateBody)(auth_validator_js_1.refreshTokenSchema), auth_controller_js_1.AuthController.refreshToken);
router.post('/forgot-password', (0, validate_middleware_js_1.validateBody)(auth_validator_js_1.forgotPasswordSchema), auth_controller_js_1.AuthController.forgotPassword);
router.post('/reset-password', (0, validate_middleware_js_1.validateBody)(auth_validator_js_1.resetPasswordSchema), auth_controller_js_1.AuthController.resetPassword);
router.post('/change-password', auth_middleware_js_1.authenticateToken, (0, validate_middleware_js_1.validateBody)(auth_validator_js_1.changePasswordSchema), auth_controller_js_1.AuthController.changePassword);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map