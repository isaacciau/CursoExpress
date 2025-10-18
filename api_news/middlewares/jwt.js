const jwt = require('jsonwebtoken');

const authenticateAdmin = (req, res, next) => {
    const authorization_header = req.headers.authorization;
    if (!authorization_header) {
        return res.status(401).send({ message: 'No se proporcionó un token' });
    }
    const token = authorization_header.split(' ')[1];

    if (!token) {
        return res.status(401).send({ message: 'Formato de token inválido' });
    }

    jwt.verify(token, 'mi_llave_secreta', (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: 'Token inválido o expirado' });
        }
        if (decoded.usuario.perfil_id === 3) { // 1 = Admin
            next();
        }
        else {
            return res.status(403).send({ message: 'Sin autorización: se requiere rol de administrador' });
        }

    });
};

const authenticateAny = (req, res, next) => {
    const authorization_header = req.headers.authorization;
    if (!authorization_header) {
        return res.status(401).send({ message: 'No se proporcionó un token' });
    }
    const token = authorization_header.split(' ')[1];

    if (!token) {
        return res.status(401).send({ message: 'Formato de token inválido' });
    }

    jwt.verify(token, 'mi_llave_secreta', (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: 'Token inválido o expirado' });
        }
        if (decoded) {
            next();
        }
        else {
            return res.status(403).send({ message: 'Sin autorización' });
        }

    });
};

module.exports = {
    authenticateAdmin,
    authenticateAny
};