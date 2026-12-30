const express = require('express');
const router = express.Router();
const {getUsers, createUser, deleteUser, editUser} = require('../controllers/user');


router.route('/').get(getUsers).post(createUser);
router.route('/:id').delete(deleteUser).put(editUser);

module.exports = router;