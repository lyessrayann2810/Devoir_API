const jwt = require('jsonwebtoken');

module.exports = (req,res,next)=>{
  const header = req.headers['authorization'];
  if(!header){
    return res.status(401).json({message:'Token manquant'});
  }
  const [type, token] = header.split(' ');
  if(type !== 'Bearer' || !token){
    return res.status(401).json({message:'Format de token invalide'});
  }
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'change_me_in_production');
    req.user = { id: payload.id, email: payload.email };
    next();
  }catch(err){
    return res.status(401).json({message:'Token invalide'});
  }
};
