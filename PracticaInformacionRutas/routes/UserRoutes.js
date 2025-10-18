const express = require('express');
const router = express.Router();

// Nuestro array de objetos que simula una base de datos.
// Usamos 'let' en lugar de 'const' porque vamos a modificarlo (agregar y eliminar usuarios).
let usuarios = [
  { id: 1, nombre: 'Math Jhon', edad: 25 },
  { id: 2, nombre: 'Ana Smith', edad: 30 },
  { id: 3, nombre: 'Peter Jones', edad: 22 },
  { id: 4, nombre: 'Maria Garcia', edad: 28 },
  { id: 5, nombre: 'Carlos Ruiz', edad: 35 },
];

// 1. RUTA PARA OBTENER TODOS LOS USUARIOS (CON FILTRADO OPCIONAL)
// Ejemplo de consulta: GET http://localhost:3000/api/usuarios?nombre=Ana
router.get('/usuarios', (req, res) => {
  const { nombre } = req.query;

  if (nombre) {
    // Si hay una query 'nombre', filtramos el array
    const usuariosFiltrados = usuarios.filter(u => 
      u.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
    res.json(usuariosFiltrados);
  } else {
    // Si no hay query, devolvemos todos los usuarios
    res.json(usuarios);
  }
});

// 2. RUTA PARA OBTENER UN USUARIO POR SU ID
// Ejemplo: GET http://localhost:3000/api/usuarios/2
router.get('/usuarios/:id', (req, res) => {
  const userId = parseInt(req.params.id); // Convertimos el ID de string a número
  const usuario = usuarios.find(u => u.id === userId);

  if (usuario) {
    res.json(usuario);
  } else {
    // Si no se encuentra el usuario, enviamos un error 404
    res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
});

// 3. RUTA PARA AGREGAR UN NUEVO USUARIO
// Ejemplo: POST http://localhost:3000/api/usuarios
router.post('/usuarios', (req, res) => {
  const nuevoUsuario = req.body;

  // Creamos un nuevo ID (simple, solo para el ejemplo)
  const nuevoId = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
  
  const usuarioConId = { id: nuevoId, ...nuevoUsuario };
  
  usuarios.push(usuarioConId);
  
  // Respondemos con un estado 201 (Creado) y el nuevo usuario
  res.status(201).json(usuarioConId);
});

// 4. RUTA PARA ELIMINAR UN USUARIO POR SU ID
// Ejemplo: DELETE http://localhost:3000/api/usuarios/3
router.delete('/usuarios/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const usuarioIndex = usuarios.findIndex(u => u.id === userId);

  if (usuarioIndex !== -1) {
    // Si encontramos el usuario, lo eliminamos con splice
    const usuarioEliminado = usuarios.splice(usuarioIndex, 1);
    res.json({ mensaje: 'Usuario eliminado correctamente', usuario: usuarioEliminado[0] });
  } else {
    // Si no se encuentra, enviamos un error 404
    res.status(404).json({ mensaje: 'Usuario no encontrado para eliminar' });
  }
});

// Exportamos el router para que pueda ser usado en app.js
module.exports = router;