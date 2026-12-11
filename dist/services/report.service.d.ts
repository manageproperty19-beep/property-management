export declare class ReportService {
    static getSummary(propertyId?: number): Promise<{
        portfolioProperties: number;
        totalUnits: number;
        occupiedUnits: number;
        occupancyRate: number;
        totalBilled: number;
        totalCollected: number;
        totalReceivables: number;
        totalExpenses: number;
        netOperatingIncome: number;
        activeWorkOrders: number;
    }>;
    static getRevenueByMonth(propertyId?: number): Promise<{
        month: string;
        billed: number;
        collected: number;
        revenue: number;
        expenses: number;
    }[]>;
    static getOccupancy(): Promise<{
        propertyId: number;
        propertyName: string;
        totalUnits: number;
        occupiedUnits: number;
        vacantUnits: number;
        occupancyRate: number;
    }[]>;
    static getExpensesByCategory(propertyId?: number): Promise<{
        category: string;
        amount: number;
    }[]>;
    static getCollectionEfficiency(): Promise<{
        overallRate: number;
        onTimePaymentRate: number;
        lateFeeRecovered: number;
        averageDaysToCollect: number;
    }>;
}
