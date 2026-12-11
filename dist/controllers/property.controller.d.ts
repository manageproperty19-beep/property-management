import { Request, Response, NextFunction } from 'express';
export declare class PropertyController {
    static list(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getById(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static create(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static update(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static delete(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static uploadDocument(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listDocuments(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listPortfolios(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static createPortfolio(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static deletePortfolio(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getPaymentMethods(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static updatePaymentMethods(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
