const { default: mongoose } = require("mongoose");

const projectSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        required : true
    },
    name : {
        type : String,
        required : true,
        unique : true
    },
    description : {
        type : String,
        trim : true,
        default : ""
    },
    client : {
        type : String,
        required : true,
    },
    status : {
        type : String,
        enum: ['Pending', 'Completed'],
        default : "Pending"
    }
}, { timestamps : true })

const Project = mongoose.model('project', projectSchema)

module.exports = Project