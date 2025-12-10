const {createUser,updateUser,deleteUser} = require('../services/userService');

exports.createUser = async (req,res,next)=>{
  try{
    const user = await createUser(req.body);
    res.status(201).json(user);
  }catch(err){ next(err); }
};

exports.updateUser = async (req,res,next)=>{
  try{
    const user = await updateUser(req.params.id, req.body);
    if(!user) return res.status(404).json({message:'Utilisateur non trouvé'});
    res.json(user);
  }catch(err){ next(err); }
};

exports.deleteUser = async (req,res,next)=>{
  try{
    const user = await deleteUser(req.params.id);
    if(!user) return res.status(404).json({message:'Utilisateur non trouvé'});
    res.json({message:'Utilisateur supprimé'});
  }catch(err){ next(err); }
};
