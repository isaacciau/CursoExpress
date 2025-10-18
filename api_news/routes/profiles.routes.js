const { Router } = require('express');
const { Profile } = require('../models/ProfileModel'); // Importamos el modelo

const router = Router();

// Definimos la ruta para obtener todos los perfiles (GET /api/profiles)
router.get('/', async (req, res) => {
    try {
        // Usamos el método findAll() de Sequelize para obtener todos los registros
        const profiles = await Profile.findAll();

        // Enviamos la respuesta en formato JSON
        res.json(profiles);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener los perfiles' });
    }
});
    
    router.post('/', async (req, res) => {
    try {
        // Obtenemos el 'nombre' del cuerpo (body) de la petición
        const { nombre } = req.body;

        // Verificamos si nos enviaron un nombre
        if (!nombre) {
            return res.status(400).json({ message: 'El campo nombre es obligatorio.' });
        }

        // Usamos el método create() de Sequelize para insertar un nuevo registro
        const newProfile = await Profile.create({
            nombre: nombre
        });

        // Respondemos con un estado 201 (Creado) y el nuevo perfil en formato JSON
        res.status(201).json(newProfile);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el perfil' });
    }
});
    router.put('/:id', async (req, res) => {
    try {
        // Obtenemos el id de los parámetros de la URL
        const { id } = req.params;
        // Obtenemos el 'nombre' del cuerpo de la petición
        const { nombre } = req.body;

        if (!nombre) {
            return res.status(400).json({ message: 'El campo nombre es obligatorio.' });
        }

        // Buscamos el perfil por su Primary Key (id)
        const profile = await Profile.findByPk(id);

        // Si no se encuentra el perfil, enviamos un error 404
        if (!profile) {
            return res.status(404).json({ message: 'Perfil no encontrado.' });
        }

        // Actualizamos el nombre del perfil
        profile.nombre = nombre;
        await profile.save(); // Guardamos los cambios en la base de datos

        // Enviamos el perfil actualizado como respuesta
        res.json(profile);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar el perfil' });
    }
});

    router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Buscamos el perfil para asegurarnos de que existe
        const profile = await Profile.findByPk(id);
        if (!profile) {
            return res.status(404).json({ message: 'Perfil no encontrado.' });
        }

        // Usamos el método destroy() para eliminar el registro
        await profile.destroy();

        // Respondemos con un estado 204 (No Content), que es el estándar para un DELETE exitoso
        res.status(204).send();

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar el perfil' });
    }
});

module.exports = router;