const express = require('express');

// 1. Importamos nuestras rutas
const userRoutes = require('./routes/UserRoutes');

// 2. Creamos la instancia de la aplicación
const app = express();
const PORT = 3000;

// 3. MIDDLEWARE: Esencial para que el servidor entienda JSON en el cuerpo de las peticiones POST.
// Debe ir ANTES de definir las rutas.
app.use(express.json());

// 4. RUTAS: Le decimos a la app que use nuestras rutas de usuario con el prefijo '/api'
app.use('/api', userRoutes);

// 5. INICIAMOS EL SERVIDOR
app.listen(PORT, () => {
  console.log(`Servidor iniciado en el puerto http://localhost:${PORT}`);
});