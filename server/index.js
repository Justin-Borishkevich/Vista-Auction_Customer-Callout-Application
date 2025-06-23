const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/customers', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM customers');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error fetching customers' })
    }
});

app.post('/api/customers', async (req, res) => {
    const { customerName } = req.body;
    if (!customerName) {
        return res.status(400).json({ error: 'Missing customerName' });
    }
    try {
        const result = await db.query(
            'INSERT INTO customers (name) VALUES ($1) RETURNING *',
            [customerName]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error inserting customer' });
    }
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
