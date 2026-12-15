const TimeEntry = require('../models/timeEntries')

const getAllTimeEntries = async (req,res,next)=>{
    try {
        const TimeEntries = await TimeEntry.find().sort()
        res.status(200).json(TimeEntries)
    } catch (error) {
        next(error);
    }
}

const createTimeEntry = async (req,res,next)=> {
    try{
        const newTimeEntry = await TimeEntry.create(req.body)
        res.status(201).json(newTimeEntry)
    }catch(error){
        next(error);
    }
}

const getTimeEntryById = async (req,res,next)=>{
    try {
        const TimeEntries = await TimeEntry.findById(req.params.id)
        res.status(200).json({message: "success", TimeEntries})
    } catch (error) {
        next(error);
    }
}
const getTimeEntryByUserId = async (req,res,next)=>{
    try {
        const TimeEntries = await TimeEntry.find({userId:req.params.id}).sort({startTime:1})
        res.status(200).json({message: "success", TimeEntries})
    } catch (error) {
        next(error);
    }
}
const updateTimeEntry = async (req,res,next)=> {
    try{
        const updatedTimeEntries = await TimeEntry.findByIdAndUpdate(req.params.id, req.body)
        res.status(201).json({message : "success", updatedTimeEntries})
    }catch(error){
        next(error);
    }
}

const deleteTimeEntry = async (req,res,next)=>{
    try {
        await TimeEntry.findByIdAndDelete(req.params.id)
        res.status(201).json({message : "success"})
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllTimeEntries,
    getTimeEntryById,
    getTimeEntryByUserId,
    createTimeEntry,
    updateTimeEntry,
    deleteTimeEntry
}
