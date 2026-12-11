import { Request, Response, NextFunction } from 'express';
export declare class MaintenanceController {
    static list(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getById(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static create(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static triage(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static approve(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listPreventive(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static createPreventive(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static updatePreventive(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static deletePreventive(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
