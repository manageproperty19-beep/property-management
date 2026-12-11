import { Request, Response, NextFunction } from 'express';
export declare class PortalController {
    static getOwnerOverview(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getOwnerDisbursements(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getOwnerDocuments(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static logOwnerDownload(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getTenantBalance(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getTenantSubmissions(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getTenantReceipts(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static submitTenantPayment(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static submitTenantWorkOrder(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getManagerOverview(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getManagerSchedule(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static updateAccessNotes(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static addTenantNote(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
