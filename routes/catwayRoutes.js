const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  getAllCatways,
  getCatway,
  createCatway,
  updateCatway,
  deleteCatway
} = require('../controllers/catwayController');

// GET /catways
router.get('/', getAllCatways);
// GET /catways/:id
router.get('/:id', getCatway);
// POST /catways (protégé)
router.post('/', auth, createCatway);
// PUT /catways/:id (protégé)
router.put('/:id', auth, updateCatway);
// PATCH /catways/:id (protégé)
router.patch('/:id', auth, updateCatway);
// DELETE /catways/:id (protégé)
router.delete('/:id', auth, deleteCatway);

module.exports = router;
