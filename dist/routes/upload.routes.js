"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const upload_controller_js_1 = require("../controllers/upload.controller.js");
const router = (0, express_1.Router)();
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB max
    },
});
router.use(auth_middleware_js_1.authenticateToken);
// POST /api/v1/uploads - Upload image/document to Cloudinary
router.post('/', upload.single('file'), upload_controller_js_1.UploadController.uploadFile);
exports.default = router;
//# sourceMappingURL=upload.routes.js.map