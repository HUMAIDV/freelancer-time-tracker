const express = require('express')
const { getAllTimeEntries, createTimeEntry, getTimeEntryById, updateTimeEntry, deleteTimeEntry, getTimeEntryByUserId } = require('../controllers/timeEntryController')
const { validateTimeEntry, validateRequest } = require('../middleware/validate')

const router = express.Router()

router
    .route('/')
    .get(getAllTimeEntries)
    .post(validateTimeEntry, validateRequest ,createTimeEntry)

router
    .route('/:id')
    // .get(getTimeEntryById)
    .get(getTimeEntryByUserId)
    .patch(updateTimeEntry)
    .delete(deleteTimeEntry)

module.exports = router
