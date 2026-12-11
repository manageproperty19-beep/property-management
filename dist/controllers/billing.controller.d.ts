import { Request, Response, NextFunction } from 'express';
export declare class BillingController {
    static listInvoices(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getInvoiceById(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static createInvoice(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static payInvoice(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static voidInvoice(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listReceipts(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static reverseReceipt(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getLedger(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static createAdjustment(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listSecurityDeposits(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static deductDeposit(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static refundDeposit(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listPaymentSubmissions(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static submitPayment(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static confirmPayment(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static rejectPayment(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static reversePayment(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static undoRejection(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
