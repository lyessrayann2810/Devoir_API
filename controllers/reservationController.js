const {
  listReservations,
  getReservationById,
  listReservationsForCatway,
  createReservation,
  deleteReservation
} = require('../services/reservationService');

exports.getAllReservations = async (req,res,next)=>{
  try{
    const reservations = await listReservations();
    res.json(reservations);
  }catch(err){ next(err); }
};

exports.getReservation = async (req,res,next)=>{
  try{
    const reservation = await getReservationById(req.params.idReservation || req.params.id);
    if(!reservation) return res.status(404).json({message:'Réservation non trouvée'});
    res.json(reservation);
  }catch(err){ next(err); }
};

exports.getReservationsForCatway = async (req,res,next)=>{
  try{
    const reservations = await listReservationsForCatway(req.params.id);
    res.json(reservations);
  }catch(err){ next(err); }
};

exports.createReservation = async (req,res,next)=>{
  try{
    const reservation = await createReservation(req.params.id, req.body);
    res.status(201).json(reservation);
  }catch(err){ next(err); }
};

exports.deleteReservation = async (req,res,next)=>{
  try{
    const reservation = await deleteReservation(req.params.idReservation);
    if(!reservation) return res.status(404).json({message:'Réservation non trouvée'});
    res.json({message:'Réservation supprimée'});
  }catch(err){ next(err); }
};
