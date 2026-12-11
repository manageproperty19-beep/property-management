"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_js_1 = require("./app.js");
const env_js_1 = require("./config/env.js");
const database_js_1 = require("./config/database.js");
async function bootstrap() {
    await (0, database_js_1.connectDatabase)();
    const server = app_js_1.app.listen(env_js_1.env.PORT, () => {
        console.log(`
🚀 =========================================================
🏢 RentLock Enterprise Property Management REST API
🌐 Server running on: http://localhost:${env_js_1.env.PORT}
📡 Base API endpoint: http://localhost:${env_js_1.env.PORT}/api/v1
🩺 Health check:      http://localhost:${env_js_1.env.PORT}/health
📁 Mode:              ${env_js_1.env.NODE_ENV.toUpperCase()}
=========================================================
    `);
    });
    server.on('error', (error) => {
        if (error.code === 'EADDRINUSE') {
            console.error(`\n❌ Error: Port ${env_js_1.env.PORT} is already in use by another process.`);
            console.error(`💡 Run this in PowerShell to free port ${env_js_1.env.PORT}:`);
            console.error(`   Stop-Process -Id (Get-NetTCPConnection -LocalPort ${env_js_1.env.PORT}).OwningProcess -Force\n`);
        }
        else {
            console.error('❌ Server error:', error);
        }
        process.exit(1);
    });
    const handleShutdown = async (signal) => {
        console.log(`\n🛑 Received ${signal}. Gracefully shutting down...`);
        server.close(async () => {
            await database_js_1.prisma.$disconnect();
            console.log('✅ MySQL connection closed. Server terminated cleanly.');
            process.exit(0);
        });
    };
    process.on('SIGINT', () => handleShutdown('SIGINT'));
    process.on('SIGTERM', () => handleShutdown('SIGTERM'));
}
bootstrap().catch((error) => {
    console.error('❌ Fatal bootstrap failure:', error);
    process.exit(1);
});
//# sourceMappingURL=server.js.map