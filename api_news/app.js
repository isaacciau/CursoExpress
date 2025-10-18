// app.js

const express = require('express');

// IMPORTAR RUTAS (asegúrate que los nombres coincidan con tus archivos)
const profileRoutes = require('./routes/profiles.routes');
const categoryRoutes = require('./routes/categories.routes');
const userRoutes = require('./routes/users.routes');
const stateRoutes = require('./routes/states.routes');
const newsRoutes = require('./routes/news.routes');
const authRoutes = require('./routes/AuthRoute');

const app = express();
const PORT = 3000;

app.use(express.json());

// USAR LAS RUTAS (con prefijos unificados en español)
app.use('/api/perfiles', profileRoutes);
app.use('/api/categorias', categoryRoutes);
app.use('/api/usuarios', userRoutes);
app.use('/api/estados', stateRoutes);
app.use('/api/noticias', newsRoutes); // <-- URL correcta
app.use('/api/auth', authRoutes);     // <-- URL correcta

app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);
});

module.exports = app;