import { Request, Response, NextFunction } from 'express';
import { sendError, sendSuccess } from '../utils/response.js';
import {
  uploadBufferToCloudinary,
  uploadDataUriToCloudinary,
} from '../config/cloudinary.js';

export class UploadController {
  static async uploadFile(req: Request, res: Response, next: NextFunction) {
    try {
      const folder =
        (typeof req.body?.folder === 'string' && req.body.folder.trim()) ||
        (typeof req.query?.folder === 'string' && req.query.folder.trim()) ||
        undefined;

      let result;

      if (req.file && req.file.buffer) {
        result = await uploadBufferToCloudinary(req.file.buffer, {
          folder,
          resourceType: 'auto',
        });
      } else if (typeof req.body?.file === 'string' && req.body.file.startsWith('data:')) {
        result = await uploadDataUriToCloudinary(req.body.file, {
          folder,
          resourceType: 'auto',
        });
      } else {
        return sendError(
          res,
          'No file provided. Send a multipart "file" field or a base64 data URI in "file".',
          400,
          'FILE_REQUIRED'
        );
      }

      return sendSuccess(
        res,
        {
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
          width: result.width,
          height: result.height,
          bytes: result.bytes,
        },
        'File uploaded to Cloudinary successfully',
        201
      );
    } catch (err: any) {
      if (err?.status === 503) {
        return sendError(res, err.message, 503, err.code || 'CLOUDINARY_NOT_CONFIGURED');
      }
      next(err);
    }
  }
}
