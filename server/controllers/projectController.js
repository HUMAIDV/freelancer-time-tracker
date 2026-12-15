const Project = require('../models/projects')

const getAllProjects = async (req,res,next)=>{
    try {
        const Projects = await Project.find()
        res.status(200).json(Projects)
    } catch (error) {
        next(error);
    }
}

const createProject = async (req,res,next)=> {
    try{
        const newProject = await Project.create(req.body)
        res.status(201).json({message : "success", newProject})
    }catch(error){
        next(error);
    }
}

const getProjectById = async (req,res,next)=>{
    try {
        const Projects = await Project.findById(req.params.id)
        res.status(200).json({message: "success", Projects})
    } catch (error) {
       next(error);
    }
}
const getProjectByUserId = async (req,res,next)=>{
    try {
        const Projects = await Project.find({userId : req.params.id})
        res.status(200).json({message: "success", Projects})
    } catch (error) {
       next(error);
    }
}
const updateProject = async (req,res,next)=> {
    try{
        const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body)
        res.status(201).json(updatedProject)
    }catch(error){
        next(error);
    }
}

const deleteProject = async (req,res,next)=>{
    try {
        await Project.findByIdAndDelete(req.params.id)
        res.status(201).json({message : "success"})
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllProjects,
    getProjectById,
    getProjectByUserId,
    createProject,
    updateProject,
    deleteProject
}
