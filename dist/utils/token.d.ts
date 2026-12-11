import { AuthUserPayload, EffectivePermissions } from '../types/index.js';
interface TokenPayload {
    user: AuthUserPayload;
    permissions?: EffectivePermissions;
}
export declare function generateAccessToken(user: AuthUserPayload, permissions?: EffectivePermissions): string;
export declare function generateRefreshToken(user: AuthUserPayload): string;
export declare function verifyAccessToken(token: string): TokenPayload;
export declare function verifyRefreshToken(token: string): {
    userId: number;
};
export {};
