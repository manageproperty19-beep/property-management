import { Request, Response, NextFunction } from 'express';
export declare class MessageController {
    static listThreads(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getThreadMessages(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static getMessagesByContact(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static sendMessage(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    static markRead(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
