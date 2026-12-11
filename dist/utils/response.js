"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSuccess = sendSuccess;
exports.sendError = sendError;
exports.sendPaginated = sendPaginated;
function sendSuccess(res, data, message, statusCode = 200) {
    const payload = {
        success: true,
        ...(data !== undefined && { data }),
        ...(message && { message }),
    };
    return res.status(statusCode).json(payload);
}
function sendError(res, message, statusCode = 400, code = 'BAD_REQUEST', details) {
    const payload = {
        success: false,
        error: {
            code,
            message,
            ...(details !== undefined && { details }),
        },
    };
    return res.status(statusCode).json(payload);
}
function sendPaginated(res, items, total, page, limit, statusCode = 200) {
    const pages = Math.ceil(total / limit) || 1;
    const result = {
        items,
        pagination: {
            total,
            page,
            limit,
            pages,
        },
    };
    return res.status(statusCode).json({
        success: true,
        data: result,
    });
}
//# sourceMappingURL=response.js.map