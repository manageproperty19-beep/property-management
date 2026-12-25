import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { env } from './env.js';

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    env.CLOUDINARY_CLOUD_NAME?.trim() &&
      env.CLOUDINARY_API_KEY?.trim() &&
      env.CLOUDINARY_API_SECRET?.trim()
  );
}

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export interface CloudinaryUploadOptions {
  folder?: string;
  resourceType?: 'image' | 'raw' | 'auto' | 'video';
}

export function ensureCloudinaryConfigured(): void {
  if (!isCloudinaryConfigured()) {
    const err = new Error(
      'Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in backend/.env.'
    ) as Error & { status?: number; code?: string };
    err.status = 503;
    err.code = 'CLOUDINARY_NOT_CONFIGURED';
    throw err;
  }
}

export async function uploadBufferToCloudinary(
  buffer: Buffer,
  options: CloudinaryUploadOptions = {}
): Promise<UploadApiResponse> {
  ensureCloudinaryConfigured();
  const folder = options.folder || env.CLOUDINARY_FOLDER || 'rentlock';
  const resourceType = options.resourceType || 'auto';

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error || !result) {
          return reject(error || new Error('Cloudinary upload failed without result'));
        }
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export async function uploadDataUriToCloudinary(
  dataUri: string,
  options: CloudinaryUploadOptions = {}
): Promise<UploadApiResponse> {
  ensureCloudinaryConfigured();
  const folder = options.folder || env.CLOUDINARY_FOLDER || 'rentlock';
  const resourceType = options.resourceType || 'auto';

  return cloudinary.uploader.upload(dataUri, {
    folder,
    resource_type: resourceType,
  });
}

export { cloudinary };
