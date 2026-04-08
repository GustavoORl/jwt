require('dotenv').config();; //isso é a mesma coisa disso: const dotenv = require('dotenv').config
// ou require('dotenv').config, a diferença é que como eu não vou usar a variavel para nada,
//eu posso simplesmente, não declara-la e executar o método diretamente;

const express = require('express');
const app = express();
const userRouter = require('./routes/userRouter');
const mongoose = require('mongoose');
const adminRouter = require('./routes/adminRouter');

mongoose.connect(process.env.MONGO_CONNECTION_URL);

db = mongoose.connection;

db.on('error', (error)=>{console.log(error)});
db.once('open', ()=>{console.log('DB conectado')});

app.use('/user', express.json(), userRouter);

app.use('/admin', express.json(), adminRouter);

app.listen(process.env.PORT, ()=>{console.log("Server running")})