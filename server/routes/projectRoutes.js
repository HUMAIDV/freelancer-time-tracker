// import express from 'express'
const express = require('express')
const { createProject, getAllProjects, getProjectById, updateProject, deleteProject, getProjectByUserId } = require('../controllers/projectController')
const { validateProject, validateRequest } = require('../middleware/validate')

const router = express.Router()

router
    .route('/')
    .get(getAllProjects)
    .post(validateProject, validateRequest, createProject)

router
    .route('/:id')
    .get(getProjectById)
    .patch(updateProject)
    .delete(deleteProject)

router.get('/:id/user',getProjectByUserId)

module.exports = router