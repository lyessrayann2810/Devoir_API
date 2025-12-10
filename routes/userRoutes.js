const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');

// POST /users
router.post('/', auth, createUser);
// PUT /users/:id
router.put('/:id', auth, updateUser);
// DELETE /users/:id
router.delete('/:id', auth, deleteUser);

module.exports = router;
