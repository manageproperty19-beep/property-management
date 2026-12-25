"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadController = void 0;
const response_js_1 = require("../utils/response.js");
const cloudinary_js_1 = require("../config/cloudinary.js");
class UploadController {
    static async uploadFile(req, res, next) {
        try {
            const folder = (typeof req.body?.folder === 'string' && req.body.folder.trim()) ||
                (typeof req.query?.folder === 'string' && req.query.folder.trim()) ||
                undefined;
            let result;
            if (req.file && req.file.buffer) {
                result = await (0, cloudinary_js_1.uploadBufferToCloudinary)(req.file.buffer, {
                    folder,
                    resourceType: 'auto',
                });
            }
            else if (typeof req.body?.file === 'string' && req.body.file.startsWith('data:')) {
                result = await (0, cloudinary_js_1.uploadDataUriToCloudinary)(req.body.file, {
                    folder,
                    resourceType: 'auto',
                });
            }
            else {
                return (0, response_js_1.sendError)(res, 'No file provided. Send a multipart "file" field or a base64 data URI in "file".', 400, 'FILE_REQUIRED');
            }
            return (0, response_js_1.sendSuccess)(res, {
                url: result.secure_url,
                publicId: result.public_id,
                format: result.format,
                width: result.width,
                height: result.height,
                bytes: result.bytes,
            }, 'File uploaded to Cloudinary successfully', 201);
        }
        catch (err) {
            if (err?.status === 503) {
                return (0, response_js_1.sendError)(res, err.message, 503, err.code || 'CLOUDINARY_NOT_CONFIGURED');
            }
            next(err);
        }
    }
}
exports.UploadController = UploadController;
//# sourceMappingURL=upload.controller.js.map