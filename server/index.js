const express = require('express');
const axios = require('axios')
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
const allowedOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:3000';
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());


//--------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------- Retrieving Routes --------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------


// Retrieve customers and their audio files
app.get('/api/customers', async (req, res) => {
    try {
        const result = await db.query(`
            SELECT c.*, a.audio_base64 as audio_base64
            FROM customers c
            LEFT JOIN audio_files a ON a.customer_id = c.id
            ORDER BY a.created_at DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error fetching customers' });
    }
});



// Retrieve Customer Scan Logs
app.get('/api/scan-logs', async (req, res) => {
    try {
        const logs = await db.query(`
            SELECT sl.id, c.name, sl.scanned_at
            FROM scan_logs sl
            JOIN customers c ON sl.customer_id = c.id
            ORDER BY sl.scanned_at DESC
        `);
        res.json(logs.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error fetching scan logs' })
    }
});


//--------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------- Inserting and Sythesizing Routes -------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------


// Postgres db requests for handling a scanned customer QR code
app.post('/api/customers/scan', async (req, res) => {
    const { customerName, voiceProfile = 'en-AU-Chirp-HD-D', languageCode = 'en-AU' } = req.body;
    if (!customerName) {
        return res.status(400).json({ error: 'Missing customerName' });
    }

    try {
        // Check if customer already exists
        const customerResult = await db.query(
            'SELECT * FROM customers WHERE name = $1',
            [customerName]
        );

        const isExistingCustomer = customerResult.rows.length > 0;

        let customer;
        if (isExistingCustomer) {
            customer = customerResult.rows[0];
        } else {
            // Create new customer
            const insertCustomer = await db.query(
                'INSERT INTO customers (name) VALUES ($1) RETURNING *',
                [customerName]
            );
            customer = insertCustomer.rows[0];
        }

        // Find Existing Text To Speech Audio
        const audioResult = await db.query(
            `SELECT * FROM audio_files WHERE customer_id = $1 AND voice_profile = $2 AND language_code = $3 ORDER BY created_at DESC LIMIT 1`,
            [customer.id, voiceProfile, languageCode]
        );

        let audioBase64;
        if (audioResult.rows.length > 0) {
            audioBase64 = audioResult.rows[0].audio_base64;
        } else {

            // Synthesize Text To Speech
            const apiKey = process.env.GOOGLE_CLOUD_API_KEY;
            const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`
            const payload = {
                "input": {
                    "text": customerName
                },
                "voice": {
                    "languageCode": languageCode,
                    "name": voiceProfile
                },
                "audioConfig": {
                    "audioEncoding": "MP3",
                    "effectsProfileId": ["large-home-entertainment-class-device"],
                    "pitch": 0,
                    "speakingRate": 0.8
                }
            };

            const ttsResponse = await axios.post(endpoint, payload);
            audioBase64 = ttsResponse.data.audioContent;

            // Save audio
            await db.query(
                'INSERT INTO audio_files (customer_id, audio_base64, voice_profile, language_code) VALUES ($1, $2, $3, $4)',
                [customer.id, audioBase64, voiceProfile, languageCode]
            );
        }

        // Log customer scan
        await db.query('INSERT INTO scan_logs (customer_id) VALUES ($1)', [customer.id]);

        res.json({
            customer,
            audio: audioBase64,
            message: isExistingCustomer ? 'Existing customer' : 'New customer added'
        });

    } catch (err) {
        console.error('Scan error: ', err);
        res.status(500).json({ error: 'Error handling customer scan' });
    }

});

//--------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------


// Initializing server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
