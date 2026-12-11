import { Request, Response, NextFunction } from 'express';
export declare class AuthController {
    static login(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>>>;
    static getProfile(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static logout(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    static refreshToken(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>>>;
    static forgotPassword(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static resetPassword(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static changePassword(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>>>;
}
