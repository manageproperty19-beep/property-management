import { Request, Response, NextFunction } from 'express';
export declare class ExpenseController {
    static list(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static create(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static update(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static delete(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
