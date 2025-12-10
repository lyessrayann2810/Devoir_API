require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const catwayRoutes = require('./routes/catwayRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const { seedDefaultUser } = require('./services/userService');

const app = express();
const PORT = process.env.PORT || 3000;

// middlewares globaux
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// routes API
app.use('/catways', catwayRoutes);
app.use('/', reservationRoutes); // /catways/:id/reservations & /reservations
app.use('/users', userRoutes);
app.use('/', authRoutes); // /login

// page d'accueil
app.get('/', (req,res)=>{
  res.sendFile(path.join(__dirname,'public','index.html'));
});

// page documentation
app.get('/documentation',(req,res)=>{
  res.sendFile(path.join(__dirname,'docs','api-doc.html'));
});

// gestion des erreurs
app.use((err,req,res,next)=>{
  console.error('Erreur serveur:', err);
  res.status(err.status || 500).json({message: err.message || 'Erreur serveur'});
});

// connexion MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/port_russell', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async ()=>{
  console.log('✅ Connecté à MongoDB');
  await seedDefaultUser();
}).catch(err=>{
  console.error('Erreur MongoDB', err);
});

if(require.main === module){
  app.listen(PORT, ()=> console.log(`🚢 API Port Russell sur http://localhost:${PORT}`));
}

module.exports = app;
