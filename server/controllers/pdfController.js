const PDFDocument = require('pdfkit');
const { generateReport } = require('./reportController');

const exportPDF = async (req, res, next) => {
    try {
        const { userId, startDate, endDate } = req.query;

        const report = await generateReport(userId, startDate, endDate);

        const doc = new PDFDocument({ margin: 50 });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader(
            'Content-Disposition',
            'attachment; filename="time-report.pdf"'
        );

        doc.pipe(res);

        // Title
        doc.fontSize(20)
            .text('Freelancer Time Tracker', { align: 'center' });

        doc.moveDown();

        doc.fontSize(14)
            .text('Time Tracking Report', { align: 'center' });

        doc.moveDown(2);

        // Report Details
        doc.fontSize(12).text(`From : ${report.startDate}`);
        doc.text(`To : ${report.endDate}`);

        doc.moveDown();

        // Overall Summary
        doc.fontSize(15).text('Overall Summary');
        doc.moveDown(0.5);

        doc.fontSize(11)
            .text(`Total Projects: ${report.totalProjects}`)
            .text(`Total Time Worked: ${report.totalTime}`);

        doc.moveDown(2);

        // Project Breakdown
        doc.fontSize(15).text('Project-wise Breakdown');
        doc.moveDown();

        // Table Header
        const tableTop = doc.y;

        doc.fontSize(10)
            .text('Project Name', 50, tableTop)
            .text('Total Time Worked', 430, tableTop);

        doc.moveDown();

        doc.moveTo(50, doc.y)
            .lineTo(550, doc.y)
            .stroke();

        doc.moveDown();

        // Project Rows
        doc.fontSize(10);

        report.projects.forEach(project => {
            const rowY = doc.y;

            if (rowY > 700) {
                doc.addPage();
            }

            doc.text(project.projectName, 50, doc.y, { width: 220 });
            doc.text(project.totalTime, 430, rowY);

            doc.moveDown(1.5);
        });

        doc.moveDown();

        // Grand Total
        doc.moveTo(50, doc.y)
            .lineTo(550, doc.y)
            .stroke();

        doc.moveDown();

        const tableBottom = doc.y;

        doc.fontSize(12)
            .text('GRAND TOTAL:', 50, tableBottom)
            .text(report.totalTime, 430, tableBottom)

        doc.end();

    } catch (error) {
        next(error);
    }
};

module.exports = { exportPDF }