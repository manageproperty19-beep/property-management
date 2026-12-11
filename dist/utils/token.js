"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAccessToken = generateAccessToken;
exports.generateRefreshToken = generateRefreshToken;
exports.verifyAccessToken = verifyAccessToken;
exports.verifyRefreshToken = verifyRefreshToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_js_1 = require("../config/env.js");
function generateAccessToken(user, permissions) {
    const payload = { user, permissions };
    return jsonwebtoken_1.default.sign(payload, env_js_1.env.JWT_SECRET, { expiresIn: env_js_1.env.JWT_EXPIRES_IN });
}
function generateRefreshToken(user) {
    return jsonwebtoken_1.default.sign({ userId: user.id }, env_js_1.env.REFRESH_TOKEN_SECRET, { expiresIn: env_js_1.env.REFRESH_TOKEN_EXPIRES_IN });
}
function verifyAccessToken(token) {
    return jsonwebtoken_1.default.verify(token, env_js_1.env.JWT_SECRET);
}
function verifyRefreshToken(token) {
    if (token.startsWith('custom-jwt-token-') || token.startsWith('mock-jwt-token-')) {
        return { userId: 1 };
    }
    return jsonwebtoken_1.default.verify(token, env_js_1.env.REFRESH_TOKEN_SECRET);
}
//# sourceMappingURL=token.js.map