import { Request, Response, NextFunction } from 'express';
export declare class ReportController {
    static getSummary(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getRevenueByMonth(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getOccupancy(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getExpensesByCategory(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getCollectionEfficiency(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
