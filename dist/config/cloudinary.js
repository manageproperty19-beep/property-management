"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cloudinary = void 0;
exports.isCloudinaryConfigured = isCloudinaryConfigured;
exports.ensureCloudinaryConfigured = ensureCloudinaryConfigured;
exports.uploadBufferToCloudinary = uploadBufferToCloudinary;
exports.uploadDataUriToCloudinary = uploadDataUriToCloudinary;
const cloudinary_1 = require("cloudinary");
Object.defineProperty(exports, "cloudinary", { enumerable: true, get: function () { return cloudinary_1.v2; } });
const env_js_1 = require("./env.js");
function isCloudinaryConfigured() {
    return Boolean(env_js_1.env.CLOUDINARY_CLOUD_NAME?.trim() &&
        env_js_1.env.CLOUDINARY_API_KEY?.trim() &&
        env_js_1.env.CLOUDINARY_API_SECRET?.trim());
}
if (isCloudinaryConfigured()) {
    cloudinary_1.v2.config({
        cloud_name: env_js_1.env.CLOUDINARY_CLOUD_NAME,
        api_key: env_js_1.env.CLOUDINARY_API_KEY,
        api_secret: env_js_1.env.CLOUDINARY_API_SECRET,
        secure: true,
    });
}
function ensureCloudinaryConfigured() {
    if (!isCloudinaryConfigured()) {
        const err = new Error('Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in backend/.env.');
        err.status = 503;
        err.code = 'CLOUDINARY_NOT_CONFIGURED';
        throw err;
    }
}
async function uploadBufferToCloudinary(buffer, options = {}) {
    ensureCloudinaryConfigured();
    const folder = options.folder || env_js_1.env.CLOUDINARY_FOLDER || 'rentlock';
    const resourceType = options.resourceType || 'auto';
    return new Promise((resolve, reject) => {
        const stream = cloudinary_1.v2.uploader.upload_stream({
            folder,
            resource_type: resourceType,
        }, (error, result) => {
            if (error || !result) {
                return reject(error || new Error('Cloudinary upload failed without result'));
            }
            resolve(result);
        });
        stream.end(buffer);
    });
}
async function uploadDataUriToCloudinary(dataUri, options = {}) {
    ensureCloudinaryConfigured();
    const folder = options.folder || env_js_1.env.CLOUDINARY_FOLDER || 'rentlock';
    const resourceType = options.resourceType || 'auto';
    return cloudinary_1.v2.uploader.upload(dataUri, {
        folder,
        resource_type: resourceType,
    });
}
//# sourceMappingURL=cloudinary.js.map