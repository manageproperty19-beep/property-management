import { Request, Response, NextFunction } from 'express';
export declare class SettingsController {
    static getUserRbac(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static updateUserRbac(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static resetUserRbac(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listAuditLogs(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static purgeAllData(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getCompanySettings(_req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static updateCompanySettings(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
