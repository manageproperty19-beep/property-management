"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_js_1 = require("../services/auth.service.js");
const response_js_1 = require("../utils/response.js");
class AuthController {
    static async login(req, res, next) {
        try {
            const { email, password, role } = req.body;
            const result = await auth_service_js_1.AuthService.login(email, password, role);
            return (0, response_js_1.sendSuccess)(res, result, 'Login successful');
        }
        catch (error) {
            return (0, response_js_1.sendError)(res, error.message || 'Authentication failed', 401, 'INVALID_CREDENTIALS');
        }
    }
    static async getProfile(req, res, next) {
        try {
            if (!req.user)
                return (0, response_js_1.sendError)(res, 'Unauthorized', 401);
            const result = await auth_service_js_1.AuthService.getProfile(req.user.id);
            return (0, response_js_1.sendSuccess)(res, result);
        }
        catch (error) {
            return next(error);
        }
    }
    static async logout(req, res) {
        return (0, response_js_1.sendSuccess)(res, { loggedOut: true }, 'Successfully logged out');
    }
    static async refreshToken(req, res, next) {
        try {
            const { refreshToken } = req.body;
            const result = await auth_service_js_1.AuthService.refreshToken(refreshToken);
            return (0, response_js_1.sendSuccess)(res, result);
        }
        catch (error) {
            return (0, response_js_1.sendError)(res, error.message || 'Invalid refresh token', 401, 'INVALID_TOKEN');
        }
    }
    static async forgotPassword(req, res, next) {
        try {
            const { email } = req.body;
            const result = await auth_service_js_1.AuthService.forgotPassword(email);
            return (0, response_js_1.sendSuccess)(res, result, 'Password reset link sent to your registered email');
        }
        catch (error) {
            return next(error);
        }
    }
    static async resetPassword(req, res, next) {
        try {
            const { token, newPassword } = req.body;
            const result = await auth_service_js_1.AuthService.resetPassword(token, newPassword);
            return (0, response_js_1.sendSuccess)(res, result, 'Password has been successfully updated');
        }
        catch (error) {
            return next(error);
        }
    }
    static async changePassword(req, res, next) {
        try {
            if (!req.user?.id)
                return (0, response_js_1.sendError)(res, 'Unauthorized', 401);
            const { currentPassword, newPassword } = req.body;
            const result = await auth_service_js_1.AuthService.changePassword(req.user.id, currentPassword, newPassword, req.user.email, req.user.name, req.user.role);
            return (0, response_js_1.sendSuccess)(res, result, 'Password has been successfully updated in database');
        }
        catch (error) {
            return (0, response_js_1.sendError)(res, error.message || 'Failed to update password', 400);
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map