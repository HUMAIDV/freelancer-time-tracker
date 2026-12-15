const { generateReport } = require("./reportController");

const exportCSV = async (req, res, next) => {
    try {
        const { userId, startDate, endDate } = req.query;

        const report = await generateReport(userId, startDate, endDate);

        const rows = [
            ['FREELANCER TIME TRACKER - TIME TRACKING REPORT'],
            ['From :', report.startDate],
            ['To :', report.endDate],
            [],
            ['OVERALL SUMMARY'],
            ['Total Projects', report.totalProjects],
            ['Total Time Worked', report.totalTime],
            [],
            ['PROJECT-WISE BREAKDOWN'],
            ['Project Name', 'Total Time Worked'],
            ...report.projects.map(project => [
                project.projectName,
                project.totalTime
            ]),
            [],
            ['GRAND TOTAL', report.totalTime]
        ];

        const csv = rows.map(row =>
            row.map(value => {
                const text = String(value ?? '');

                return /[",\r\n]/.test(text)
                    ? `"${text.replace(/"/g, '""')}"`
                    : text;
                    
            }).join(',')
        ).join('\r\n');

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader(
            'Content-Disposition',
            'attachment; filename="time-report.csv"'
        );

        res.status(200).send(csv);

    } catch (error) {
        next(error);
    }
};

module.exports = { exportCSV }