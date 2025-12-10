const chai = require('chai');
const expect = chai.expect;
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');

describe('API Port Russell - smoke tests', function(){
  this.timeout(10000);

  before(async ()=>{
    // s'assurer que Mongo est connecté
    if(mongoose.connection.readyState === 0){
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/port_russell', {
        useNewUrlParser:true,
        useUnifiedTopology:true
      });
    }
  });

  it('GET /catways doit répondre 200', async ()=>{
    const res = await request(app).get('/catways');
    expect(res.status).to.equal(200);
  });

  it('POST /login avec mauvais identifiants doit répondre 401', async ()=>{
    const res = await request(app)
      .post('/login')
      .send({email:'wrong@example.com', password:'wrong'});
    expect(res.status).to.equal(401);
  });
});
