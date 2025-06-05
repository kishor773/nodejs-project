const jwt = require('jsonwebtoken');
const secretKey = process.env.JWT_SECRET;

function generateJWT(payload) {
    return jwt.sign(payload, secretKey, { expiresIn: '24h' });
}

function verifyJWT(req, res, next) {
    const token = req.headers.authorization;
    if ((!token)) {
        return res.status(401).json({ error: 'Unauthorized access. No token provided.' });
    }
    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            return res.status(401).json({ error: 'Unauthorized access. Invalid token.' });
        }
        req.user = decoded;
        next();
    })
}


module.exports = { generateJWT, verifyJWT }