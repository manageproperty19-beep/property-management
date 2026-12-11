"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
exports.connectDatabase = connectDatabase;
const client_1 = require("@prisma/client");
const env_js_1 = require("./env.js");
exports.prisma = global.prisma ||
    new client_1.PrismaClient({
        log: env_js_1.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    });
if (env_js_1.env.NODE_ENV !== 'production') {
    global.prisma = exports.prisma;
}
async function connectDatabase() {
    try {
        await exports.prisma.$connect();
        console.log('✅ MySQL Database connected successfully via Prisma ORM');
    }
    catch (error) {
        console.error('❌ Database connection failed:', error);
        // In dev mode we don't necessarily kill the app immediately so routes can still compile
    }
}
//# sourceMappingURL=database.js.map