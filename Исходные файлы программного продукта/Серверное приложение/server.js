const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./database');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/transactions', require('./routes/transactions'));

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Personal Finance Advisor API',
        status: 'running',
        version: '1.0.0'
    });
});

app.use('*', (req, res) => {
    res.status(404).json({ message: 'Маршрут не найден' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n=================================`);
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`📍 http://localhost:${PORT}`);
    console.log(`=================================\n`);
});

process.on('SIGINT', () => {
    db.close((err) => {
        if (err) console.error('Ошибка при закрытии БД:', err);
        else console.log('✅ Соединение с БД закрыто');
        process.exit(0);
    });
});