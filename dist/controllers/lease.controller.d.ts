import { Request, Response, NextFunction } from 'express';
export declare class LeaseController {
    static list(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getById(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static draft(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static update(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static delete(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static sign(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static terminate(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
