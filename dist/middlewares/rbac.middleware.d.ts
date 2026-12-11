import { Request, Response, NextFunction } from 'express';
import { EffectivePermissions } from '../types/index.js';
import { UserRole } from '@prisma/client';
export declare function requireRole(...allowedRoles: UserRole[]): (req: Request, res: Response, next: NextFunction) => Response | void;
export declare function requirePermission(permissionKey: keyof Omit<EffectivePermissions, 'isCustomOverride'>): (req: Request, res: Response, next: NextFunction) => Response | void;
