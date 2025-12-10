const {authenticate} = require('../services/userService');

exports.login = async (req,res,next)=>{
  try{
    const result = await authenticate(req.body);
    if(!result) return res.status(401).json({message:'Identifiants invalides'});
    res.json({
      token: result.token,
      user: {id:result.user._id, email:result.user.email, name:result.user.name}
    });
  }catch(err){ next(err); }
};
