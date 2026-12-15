const express = require('express');
const { getProjectReport } = require('../controllers/reportController');
const { exportCSV } = require('../controllers/csvController');
const { exportPDF } = require('../controllers/pdfController');
const { validateReport, validateRequest } = require('../middleware/validate');

const router = express.Router()

router.get('/', validateReport, validateRequest, getProjectReport)
router.get('/export/csv', validateReport, validateRequest, exportCSV);
router.get('/export/pdf', validateReport, validateRequest, exportPDF);

module.exports = router
