"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateBody = validateBody;
exports.validateQuery = validateQuery;
exports.validateParams = validateParams;
const zod_1 = require("zod");
const response_js_1 = require("../utils/response.js");
function validateBody(schema) {
    return async (req, res, next) => {
        try {
            req.body = await schema.parseAsync(req.body);
            return next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const issues = error.issues.map((issue) => ({
                    field: issue.path.join('.'),
                    issue: issue.message,
                }));
                const readable = issues
                    .map((i) => (i.field ? `${i.field}: ${i.issue}` : i.issue))
                    .join(', ');
                return (0, response_js_1.sendError)(res, readable || 'Request validation failed', 400, 'VALIDATION_ERROR', issues);
            }
            return (0, response_js_1.sendError)(res, 'Malformed request body', 400, 'MALFORMED_INPUT');
        }
    };
}
function validateQuery(schema) {
    return async (req, res, next) => {
        try {
            req.query = (await schema.parseAsync(req.query));
            return next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const issues = error.issues.map((issue) => ({
                    field: issue.path.join('.'),
                    issue: issue.message,
                }));
                return (0, response_js_1.sendError)(res, 'Invalid query parameters', 400, 'VALIDATION_ERROR', issues);
            }
            return (0, response_js_1.sendError)(res, 'Malformed query parameters', 400, 'MALFORMED_QUERY');
        }
    };
}
function validateParams(schema) {
    return async (req, res, next) => {
        try {
            req.params = (await schema.parseAsync(req.params));
            return next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const issues = error.issues.map((issue) => ({
                    field: issue.path.join('.'),
                    issue: issue.message,
                }));
                return (0, response_js_1.sendError)(res, 'Invalid route parameters', 400, 'VALIDATION_ERROR', issues);
            }
            return (0, response_js_1.sendError)(res, 'Malformed route parameters', 400, 'MALFORMED_PARAMS');
        }
    };
}
//# sourceMappingURL=validate.middleware.js.map