"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const client_1 = require("@prisma/client");
const response_js_1 = require("../utils/response.js");
const env_js_1 = require("../config/env.js");
function errorHandler(err, _req, res, _next) {
    console.error('🔥 Global Error Handler caught an error:', err);
    // Prisma database connection / unreachable error (e.g. XAMPP MySQL offline)
    if (err instanceof client_1.Prisma.PrismaClientInitializationError ||
        err.name === 'PrismaClientInitializationError' ||
        (typeof err.message === 'string' && (err.message.includes("Can't reach database server") || err.message.includes('ECONNREFUSED')))) {
        return (0, response_js_1.sendError)(res, 'Database connection failed. Please ensure XAMPP (MySQL) is running on port 3306.', 503, 'DATABASE_UNAVAILABLE');
    }
    // Prisma unique constraint violation (e.g. duplicate email, unitNumber)
    if (err instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2002') {
            const target = err.meta?.target?.join(', ') || 'field';
            return (0, response_js_1.sendError)(res, `A record with this ${target} already exists.`, 409, 'RESOURCE_CONFLICT', err.meta);
        }
        // Record to update/delete does not exist
        if (err.code === 'P2025') {
            return (0, response_js_1.sendError)(res, 'The requested record was not found or has already been deleted.', 404, 'RESOURCE_NOT_FOUND', err.meta);
        }
        // Foreign key constraint failed
        if (err.code === 'P2003') {
            return (0, response_js_1.sendError)(res, 'Related record not found or foreign key constraint violation.', 400, 'FOREIGN_KEY_VIOLATION', err.meta);
        }
    }
    const statusCode = typeof err.statusCode === 'number' ? err.statusCode : 500;
    const message = err.message || 'An unexpected internal server error occurred';
    const code = err.code || (statusCode === 404 ? 'NOT_FOUND' : 'INTERNAL_SERVER_ERROR');
    const details = env_js_1.env.NODE_ENV === 'development' ? err.stack : undefined;
    return (0, response_js_1.sendError)(res, message, statusCode, code, details);
}
//# sourceMappingURL=error.middleware.js.map