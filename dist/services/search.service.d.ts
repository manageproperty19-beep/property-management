export declare class SearchService {
    static searchAll(query: string): Promise<{
        properties: {
            id: number;
            name: string;
            city: string;
            address: string;
        }[];
        units: {
            status: import(".prisma/client").$Enums.UnitStatus;
            property: {
                id: number;
                name: string;
            };
            id: number;
            unitNumber: string;
        }[];
        tenants: {
            id: number;
            name: string;
            email: string;
            phone: string;
        }[];
        invoices: {
            status: import(".prisma/client").$Enums.InvoiceStatus;
            id: number;
            invoiceNumber: string;
            description: string;
            amount: import("@prisma/client/runtime/library").Decimal;
        }[];
        tickets: {
            status: import(".prisma/client").$Enums.TicketStatus;
            id: number;
            ticketNumber: string;
            title: string;
            priority: import(".prisma/client").$Enums.TicketPriority;
        }[];
    }>;
}
