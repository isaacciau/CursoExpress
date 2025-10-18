// routes/news.routes.js

const express = require('express');
const { get, getById, create, update, destroy } = require('../controllers/NewController');
const { validatorNewCreate, validatorNewUpdate } = require('../validators/NewValidator');
const { authenticateAny } = require('../middlewares/jwt');

const api = express.Router();

// Rutas públicas (cualquiera puede ver)
api.get('/', get); // Correcto: se combina con /api/noticias
api.get('/:id', getById); // Correcto: se combina con /api/noticias/:id

// Rutas protegidas (para cualquier usuario con token)
api.post('/', authenticateAny, validatorNewCreate, create); // Correcto: se combina con /api/noticias
api.put('/:id', authenticateAny, validatorNewUpdate, update);
api.delete('/:id', authenticateAny, destroy);

module.exports = api;