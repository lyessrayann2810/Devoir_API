const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  getAllReservations,
  getReservation,
  getReservationsForCatway,
  createReservation,
  deleteReservation
} = require('../controllers/reservationController');

// GET /reservations (protégé)
router.get('/reservations', auth, getAllReservations);
// GET /reservations/:id (protégé)
router.get('/reservations/:id', auth, getReservation);

// GET /catways/:id/reservations (protégé)
router.get('/catways/:id/reservations', auth, getReservationsForCatway);
// GET /catways/:id/reservations/:idReservation (protégé)
router.get('/catways/:id/reservations/:idReservation', auth, getReservation);
// POST /catways/:id/reservations (protégé)
router.post('/catways/:id/reservations', auth, createReservation);
// DELETE /catways/:id/reservations/:idReservation (protégé)
router.delete('/catways/:id/reservations/:idReservation', auth, deleteReservation);

module.exports = router;
