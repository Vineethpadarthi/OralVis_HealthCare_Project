import express from 'express';
import multer from 'multer';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';
import cloudinary from '../utils/cloudinary.js';
import PDFDocument from 'pdfkit';

const router = express.Router();
const prisma = new PrismaClient();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/scans/upload (Technician only)
router.post('/upload', authenticateToken, authorizeRole('technician'), upload.single('scanImage'), async (req, res) => {
  try {
    const { patientName, patientId, scanType, region } = req.body;
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'No image uploaded' });
    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload_stream({ resource_type: 'image' }, async (error, result) => {
      if (error) return res.status(500).json({ message: 'Cloudinary upload failed' });
      // Save to DB
      const scan = await prisma.scan.create({
        data: {
          patientName,
          patientId,
          scanType,
          region,
          imageUrl: result.secure_url,
          userId: req.user.userId,
        },
      });
      res.json(scan);
    });
    result.end(file.buffer);
  } catch (err) {
    res.status(500).json({ message: 'Upload failed' });
  }
});

// GET /api/scans (Dentist only)
router.get('/', authenticateToken, authorizeRole('dentist'), async (req, res) => {
  const scans = await prisma.scan.findMany({ orderBy: { uploadDate: 'desc' } });
  res.json(scans);
});

// GET /api/scans/:id/pdf (Dentist only)
router.get('/:id/pdf', authenticateToken, authorizeRole('dentist'), async (req, res) => {
  const scan = await prisma.scan.findUnique({ where: { id: Number(req.params.id) } });
  if (!scan) return res.status(404).json({ message: 'Scan not found' });
  // Generate PDF
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=scan_${scan.id}.pdf`);
  doc.text(`Patient Name: ${scan.patientName}`);
  doc.text(`Patient ID: ${scan.patientId}`);
  doc.text(`Scan Type: ${scan.scanType}`);
  doc.text(`Region: ${scan.region}`);
  doc.text(`Upload Date: ${scan.uploadDate}`);
  doc.image(scan.imageUrl, { fit: [400, 300] });
  doc.end();
  doc.pipe(res);
});

export default router;
