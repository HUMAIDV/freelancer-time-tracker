const { default: mongoose } = require("mongoose");

const timeEntriesSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    }, 
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    }, 
    description: {
        type: String,
        trim : true,
        default : ""
    }, 
    startTime: {
        type: Date,
        required: true
    }, 
    endTime: {
        type: Date,
        required: true,
    }, 
    duration: {
        type: Number,
        required: true,
        min: 1
    }
}, { timestampes: true })

const TimeEntry = mongoose.model('timeEntries', timeEntriesSchema)

module.exports = TimeEntry