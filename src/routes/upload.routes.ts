import { Router } from 'express';
import multer from 'multer';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { UploadController } from '../controllers/upload.controller.js';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
});

router.use(authenticateToken);

// POST /api/v1/uploads - Upload image/document to Cloudinary
router.post('/', upload.single('file'), UploadController.uploadFile);

export default router;
