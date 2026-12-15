const { body, validationResult, query } = require('express-validator');

const validateProject = [
    body('userId')
        .notEmpty()
        .withMessage('User ID is required')
        .isMongoId()
        .withMessage('Invalid user ID'),
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Project name is required'),

    body('client')
        .trim()
        .notEmpty()
        .withMessage('Client name is required'),

    body('status')
        .optional()
        .isIn(['Pending', 'Completed'])
        .withMessage('Invalid project status')
];

const validateTimeEntry = [
    body('userId')
        .notEmpty()
        .withMessage('User ID is required')
        .isMongoId()
        .withMessage('Invalid user ID'),

    body('projectId')
        .notEmpty()
        .withMessage('Project ID is required')
        .isMongoId()
        .withMessage('Invalid project ID'),

    body('startTime')
        .notEmpty()
        .withMessage('Start time is required')
        .isISO8601()
        .withMessage('Invalid start time'),

    body('endTime')
        .notEmpty()
        .withMessage('End time is required')
        .isISO8601()
        .withMessage('Invalid end time')
        .custom((endTime, { req }) => {
            if (new Date(endTime) <= new Date(req.body.startTime)) {
                throw new Error('End time must be later than start time');
            }
            return true;
        }),

    body('duration')
        .notEmpty()
        .withMessage('Duration is required')
        .isInt({ min: 1 })
        .withMessage('Duration must be a positive number')
];

const validateReport = [
        query('userId')
            .notEmpty()
            .withMessage('User ID is required')
            .isMongoId()
            .withMessage('Invalid user ID'),

        query('startDate')
            .notEmpty()
            .withMessage('Start date is required')
            .isISO8601()
            .withMessage('Invalid start date'),

        query('endDate')
            .notEmpty()
            .withMessage('End date is required')
            .isISO8601()
            .withMessage('Invalid end date')
            .custom((endDate, { req }) => {
                const startDate = req.query.startDate;

                if (new Date(endDate) < new Date(startDate)) {
                    throw new Error('End date cannot be earlier than start date');
                }

                return true;
            })
];

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: 'Validation failed',
            errors: errors.array().map(error => error.msg)
        });
    }

    next();
};

module.exports = {
    validateProject,
    validateTimeEntry,
    validateReport,
    validateRequest
};