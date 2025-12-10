const Catway = require('../models/catway');

function listCatways(){
  return Catway.find().sort({catwayNumber:1});
}

function getCatwayById(id){
  return Catway.findById(id);
}

function createCatway(data){
  return Catway.create(data);
}

function updateCatway(id,data){
  return Catway.findByIdAndUpdate(id,data,{new:true});
}

function deleteCatway(id){
  return Catway.findByIdAndDelete(id);
}

module.exports = {
  listCatways,
  getCatwayById,
  createCatway,
  updateCatway,
  deleteCatway
};
