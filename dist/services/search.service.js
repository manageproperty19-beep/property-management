"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchService = void 0;
const database_js_1 = require("../config/database.js");
class SearchService {
    static async searchAll(query) {
        if (!query || query.trim().length < 2) {
            return { properties: [], units: [], tenants: [], invoices: [], tickets: [] };
        }
        const q = query.trim();
        const [properties, units, tenants, invoices, tickets] = await Promise.all([
            database_js_1.prisma.property.findMany({
                where: {
                    OR: [{ name: { contains: q } }, { address: { contains: q } }, { city: { contains: q } }],
                },
                take: 5,
                select: { id: true, name: true, address: true, city: true },
            }),
            database_js_1.prisma.unit.findMany({
                where: {
                    OR: [{ unitNumber: { contains: q } }, { property: { name: { contains: q } } }],
                },
                take: 5,
                select: {
                    id: true,
                    unitNumber: true,
                    status: true,
                    property: { select: { id: true, name: true } },
                },
            }),
            database_js_1.prisma.tenant.findMany({
                where: {
                    OR: [{ name: { contains: q } }, { email: { contains: q } }, { phone: { contains: q } }],
                },
                take: 5,
                select: { id: true, name: true, email: true, phone: true },
            }),
            database_js_1.prisma.invoice.findMany({
                where: {
                    OR: [{ invoiceNumber: { contains: q } }, { description: { contains: q } }],
                },
                take: 5,
                select: { id: true, invoiceNumber: true, description: true, amount: true, status: true },
            }),
            database_js_1.prisma.maintenanceTicket.findMany({
                where: {
                    OR: [{ ticketNumber: { contains: q } }, { title: { contains: q } }],
                },
                take: 5,
                select: { id: true, ticketNumber: true, title: true, priority: true, status: true },
            }),
        ]);
        return { properties, units, tenants, invoices, tickets };
    }
}
exports.SearchService = SearchService;
//# sourceMappingURL=search.service.js.map