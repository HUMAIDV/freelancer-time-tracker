const express = require('express');
const router = express.Router();

const { syncUser, getAllUsers, getUserById, createUser } = require('../controllers/userController');

router
    .route('/')
    .get(getAllUsers)
    .post(createUser);

router.get('/:id', getUserById)

module.exports = router;