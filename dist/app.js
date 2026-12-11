"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ALLOWED_ORIGINS = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const env_js_1 = require("./config/env.js");
const index_js_1 = __importDefault(require("./routes/index.js"));
const error_middleware_js_1 = require("./middlewares/error.middleware.js");
const response_js_1 = require("./utils/response.js");
exports.app = (0, express_1.default)();
// ============================================================================
// Frontend URLs / Allowed Origins for CORS
// Yahan aap jitni bhi frontend URLs lagana chahe, is array me add kar sakte hain:
// ============================================================================
exports.ALLOWED_ORIGINS = [
    'http://localhost:5173', // Vite Frontend (Default)
    'http://localhost:5174', // Vite Frontend (Alternative port)
    'http://localhost:3000', // React / Next.js
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
    'http://127.0.0.1:3000',
    'property-rentlock.netlify.app'
    // Nayi URLs yahan add kar sakte hain:
    // 'https://your-frontend-domain.com',
    // 'https://admin.yourdomain.com',
];
// Security & Utility Middlewares
exports.app.use((0, helmet_1.default)());
exports.app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        // Allow requests with no origin (e.g. mobile apps, curl, Postman, server-to-server)
        if (!origin) {
            return callback(null, true);
        }
        // Check if origin is in ALLOWED_ORIGINS
        const isAllowed = exports.ALLOWED_ORIGINS.some((url) => url.toLowerCase() === origin.toLowerCase());
        // Allow matching origins or any localhost/127.0.0.1
        if (isAllowed || origin.includes('localhost') || origin.includes('127.0.0.1')) {
            return callback(null, true);
        }
        // In development mode, allow to prevent unexpected blocks
        if (env_js_1.env.NODE_ENV === 'development') {
            return callback(null, true);
        }
        return callback(new Error(`CORS policy blocked access from origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
}));
exports.app.use(express_1.default.json({ limit: '10mb' }));
exports.app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
if (env_js_1.env.NODE_ENV !== 'test') {
    exports.app.use((0, morgan_1.default)('dev'));
}
// System Health Endpoint
exports.app.get('/health', (_req, res) => {
    return (0, response_js_1.sendSuccess)(res, {
        status: 'UP',
        environment: env_js_1.env.NODE_ENV,
        timestamp: new Date().toISOString(),
        uptimeSeconds: Math.floor(process.uptime()),
    });
});
// Primary REST API Router
exports.app.use('/api/v1', index_js_1.default);
// 404 Route Not Found Catch-All
exports.app.use((req, res) => {
    return (0, response_js_1.sendError)(res, `Endpoint '${req.method} ${req.originalUrl}' does not exist on this server`, 404, 'NOT_FOUND');
});
// Centralized Global Error Handler
exports.app.use(error_middleware_js_1.errorHandler);
//# sourceMappingURL=app.js.map