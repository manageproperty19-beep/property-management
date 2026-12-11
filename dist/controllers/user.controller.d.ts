import { Request, Response, NextFunction } from 'express';
export declare class UserController {
    static listOwners(_req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static createOwner(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static updateOwner(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static deleteOwner(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static listManagers(_req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static syncManagerProperties(managerId: number, propList: any[]): Promise<void>;
    static createManager(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static updateManager(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static deleteManager(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
