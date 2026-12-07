import express from 'express';
import {
    uploadAndAnalyze,
    getAudits,
    getAuditById,
    deleteAudit
} from '../controllers/auditController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/analyze', protect, upload.single('contractPdf'), uploadAndAnalyze);
router.get('/', protect, getAudits);
router.get('/:id', protect, getAuditById);
router.delete('/:id', protect, deleteAudit);

export default router;
