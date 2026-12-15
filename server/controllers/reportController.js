const { createObjectCsvStringifier } = require('csv-writer');
const { default: mongoose } = require('mongoose');
const TimeEntry = require('../models/timeEntries');


const generateReport = async (userId, startDate, endDate, next) => {
    try {
        const report = await TimeEntry.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(userId),
                    startTime: {
                        $gte: new Date(startDate),
                        $lt: new Date(
                            new Date(endDate).getTime() + 24 * 60 * 60 * 1000
                        )
                    }
                }
            },
            {
                $group: {
                    _id: '$projectId',
                    totalMinutes: { $sum: '$duration' }
                }
            },
            {
                $lookup: {
                    from: 'projects',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'project'
                }
            },
            { $unwind: '$project' },
            {
                $project: {
                    _id: 0,
                    projectId: '$project._id',
                    projectName: '$project.name',
                    projectStatus: '$project.status',
                    totalMinutes: 1,
                }
            }
        ]);

        const totalMinutes = report.reduce(
            (total, project) => total + project.totalMinutes, 0
        );

        const formatDuration = (minutes) => {
            const hours = Math.floor(minutes / 60);
            const remainingMinutes = minutes % 60;

            return `${hours}h ${remainingMinutes}m`;
        };

        return {
            startDate,
            endDate,
            totalProjects: report.length,
            totalMinutes,
            totalTime: formatDuration(totalMinutes),
            projects: report.map(project => ({
                ...project,
                totalTime: formatDuration(project.totalMinutes)
            }))
        };
    } catch (error) {
        next(error);
    }
}


const getProjectReport = async (req, res) => {
    const { userId, startDate, endDate } = req.query;

    const report = await generateReport(userId, startDate, endDate);

    res.status(200).json(report);
};


module.exports = {
    getProjectReport,
    generateReport
};
