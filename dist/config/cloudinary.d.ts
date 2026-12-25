import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
export declare function isCloudinaryConfigured(): boolean;
export interface CloudinaryUploadOptions {
    folder?: string;
    resourceType?: 'image' | 'raw' | 'auto' | 'video';
}
export declare function ensureCloudinaryConfigured(): void;
export declare function uploadBufferToCloudinary(buffer: Buffer, options?: CloudinaryUploadOptions): Promise<UploadApiResponse>;
export declare function uploadDataUriToCloudinary(dataUri: string, options?: CloudinaryUploadOptions): Promise<UploadApiResponse>;
export { cloudinary };
