const {
  listCatways,
  getCatwayById,
  createCatway,
  updateCatway,
  deleteCatway
} = require('../services/catwayService');

exports.getAllCatways = async (req,res,next)=>{
  try{
    const catways = await listCatways();
    res.json(catways);
  }catch(err){ next(err); }
};

exports.getCatway = async (req,res,next)=>{
  try{
    const catway = await getCatwayById(req.params.id);
    if(!catway) return res.status(404).json({message:'Catway non trouvé'});
    res.json(catway);
  }catch(err){ next(err); }
};

exports.createCatway = async (req,res,next)=>{
  try{
    const catway = await createCatway(req.body);
    res.status(201).json(catway);
  }catch(err){ next(err); }
};

exports.updateCatway = async (req,res,next)=>{
  try{
    const catway = await updateCatway(req.params.id, req.body);
    if(!catway) return res.status(404).json({message:'Catway non trouvé'});
    res.json(catway);
  }catch(err){ next(err); }
};

exports.deleteCatway = async (req,res,next)=>{
  try{
    const catway = await deleteCatway(req.params.id);
    if(!catway) return res.status(404).json({message:'Catway non trouvé'});
    res.json({message:'Catway supprimé'});
  }catch(err){ next(err); }
};
