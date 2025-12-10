const Reservation = require('../models/reservation');
const Catway = require('../models/catway');

function listReservations(){
  return Reservation.find().sort({checkIn:1});
}

function getReservationById(id){
  return Reservation.findById(id);
}

function listReservationsForCatway(catwayId){
  return Reservation.find({catway:catwayId}).sort({checkIn:1});
}

async function createReservation(catwayId,{clientName,boatName,checkIn,checkOut}){
  const catway = await Catway.findById(catwayId);
  if(!catway){
    const err = new Error('Catway introuvable');
    err.status = 404;
    throw err;
  }
  return Reservation.create({
    catway: catway._id,
    catwayNumber: catway.catwayNumber,
    clientName,
    boatName,
    checkIn,
    checkOut
  });
}

function deleteReservation(id){
  return Reservation.findByIdAndDelete(id);
}

module.exports = {
  listReservations,
  getReservationById,
  listReservationsForCatway,
  createReservation,
  deleteReservation
};
