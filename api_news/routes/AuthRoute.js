// routes/AuthRoute.js

const express = require('express');
const { login, register } = require('../controllers/AuthController');
const { validatorLogin, validatorRegister } = require('../validators/AuthValidator');
const api = express.Router();

// The routes are now relative to '/api/auth'
api.post('/login', validatorLogin, login); // <-- CORREGIDO
api.post('/registro', validatorRegister, register); // <-- CORREGIDO

module.exports = api;