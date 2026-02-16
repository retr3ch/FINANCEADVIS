const jwt = require('jsonwebtoken');
const db = require('../database');

const protect = async (req, res, next) => {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            const user = await db.getAsync('SELECT id, name, email FROM users WHERE id = ?', [decoded.id]);
            
            if (!user) {
                return res.status(401).json({ message: 'Пользователь не найден' });
            }
            
            req.user = user;
            next();
        } catch (error) {
            return res.status(401).json({ message: 'Не авторизован' });
        }
    }
    
    if (!token) {
        return res.status(401).json({ message: 'Не авторизован, токен отсутствует' });
    }
};

module.exports = { protect };