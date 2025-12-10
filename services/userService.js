const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

async function seedDefaultUser(){
  const existing = await User.findOne({email:'admin@port-russell.com'});
  if(!existing){
    const passwordHash = await bcrypt.hash('admin123',10);
    await User.create({name:'Admin', email:'admin@port-russell.com', passwordHash});
    console.log('👤 Utilisateur admin créé : admin@port-russell.com / admin123');
  }
}

async function createUser({name,email,password}){
  const passwordHash = await bcrypt.hash(password,10);
  return User.create({name,email,passwordHash});
}

async function updateUser(id,{name,email,password}){
  const update = {};
  if(name) update.name = name;
  if(email) update.email = email;
  if(password){
    update.passwordHash = await bcrypt.hash(password,10);
  }
  return User.findByIdAndUpdate(id, update, {new:true});
}

async function deleteUser(id){
  return User.findByIdAndDelete(id);
}

async function authenticate({email,password}){
  const user = await User.findOne({email});
  if(!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return null;
  const token = jwt.sign(
    {id:user._id, email:user.email},
    process.env.JWT_SECRET || 'change_me_in_production',
    {expiresIn:'8h'}
  );
  return {user, token};
}

module.exports = {
  seedDefaultUser,
  createUser,
  updateUser,
  deleteUser,
  authenticate
};
