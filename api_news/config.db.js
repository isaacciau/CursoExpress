const { Sequelize } = require('sequelize');

// Parámetros de conexión para la base de datos db_news en XAMPP
const dbName = 'db_news';
const dbUser = 'root';
const dbPassword = ''; // La contraseña por defecto en XAMPP es vacía
const dbHost = 'localhost';

const connection = new Sequelize(dbName, dbUser, dbPassword, {
    host: dbHost,
    dialect: 'mysql'
});

// Autenticación para verificar si la conexión fue exitosa
connection.authenticate()
    .then(() => {
        console.log('Se ha establecido conexión con la base de datos con éxito.');
    })
    .catch(err => {
        console.error('No se pudo conectar a la base de datos:', err);
    });

module.exports = { connection };