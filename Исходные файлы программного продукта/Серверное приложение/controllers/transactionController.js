const db = require('../database');

const createTransaction = async (req, res) => {
    try {
        const type = req.body.type;
        const category = req.body.category;
        const amount = req.body.amount;
        const description = req.body.description || '';
        
        const result = await db.runAsync(
            'INSERT INTO transactions (userId, type, category, amount, description, date) VALUES (?, ?, ?, ?, ?, ?)',
            [req.user.id, type, category, amount, description, new Date().toISOString()]
        );

        const transaction = await db.getAsync('SELECT * FROM transactions WHERE id = ?', [result.id]);
        
        res.status(201).json({
            success: true,
            transaction: transaction
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const getTransactions = async (req, res) => {
    try {
        const transactions = await db.allAsync(
            'SELECT * FROM transactions WHERE userId = ? ORDER BY date DESC',
            [req.user.id]
        );
        
        res.json({
            success: true,
            transactions: transactions
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const updateTransaction = async (req, res) => {
    try {
        const { amount } = req.body;
        
        const result = await db.runAsync(
            'UPDATE transactions SET amount = ? WHERE id = ? AND userId = ?',
            [amount, req.params.id, req.user.id]
        );
        
        if (result.changes === 0) {
            return res.status(404).json({ message: 'Транзакция не найдена' });
        }
        
        res.json({
            success: true,
            message: 'Транзакция обновлена'
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

const deleteTransaction = async (req, res) => {
    try {
        const result = await db.runAsync(
            'DELETE FROM transactions WHERE id = ? AND userId = ?',
            [req.params.id, req.user.id]
        );
        
        if (result.changes === 0) {
            return res.status(404).json({ message: 'Транзакция не найдена' });
        }
        
        res.json({
            success: true,
            message: 'Транзакция удалена'
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

module.exports = {
    createTransaction: createTransaction,
    getTransactions: getTransactions,
    updateTransaction: updateTransaction,
    deleteTransaction: deleteTransaction
};