import React, { useState } from "react";
import QrScanner from "../components/QrScanner";
import TextToSpeech from "../components/TextToSpeech";
import { scanCustomer } from "../services/api";
import "./Home.css";

export default function Home() {
    const [scannedCustomers, setScannedCustomers] = useState([]);
    const [error, setError] = useState(null);
    const [newAudio, setNewAudio] = useState(null)
    const [selectedVoiceProfile, setSelectedVoiceProfile] = useState('en-AU-Chirp-HD-D');
    const [selectedLanguageCode, setSelectedLanguageCode] = useState('en-AU');


    const handleScan = async (qrCode) => {
        const id = Date.now();
        setScannedCustomers((prev) => [{ id, qrCode }, ...prev]);
        setTimeout(() => setScannedCustomers(prev => prev.filter(c => c.id !== id)), 5000);

        try {
            const data = await scanCustomer(qrCode, selectedVoiceProfile, selectedLanguageCode);
            const audio = `data:audio/mp3;base64,${data.audio}`;
            // setNewAudio({ id, audio });

            localStorage.setItem('lastScannedCustomer', JSON.stringify({
                id: id,
                qrCode: qrCode,
                audio: audio
            }))

            setTimeout(() => {
                const storedItem = localStorage.getItem('lastScannedCustomer');
                if (storedItem) {
                    const parsed = JSON.parse(storedItem);
                    if (parsed.id === id) {
                        localStorage.removeItem('lastScannedCustomer');
                    }
                }
            }, 2000);

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Welcome to the QR Customer App!</h2>

            {/* Dropdowns to select voice and language */}
            {/* <label>
                Voice Profile:
                <select value={selectedVoiceProfile} onChange={e => setSelectedVoiceProfile(e.target.value)}>
                    <option value="en-AU-Chirp-HD-D">Australian Male (Chirp)</option>
                    <option value="en-US-Wavenet-D">US Male (Wavenet)</option>
                </select>
            </label>

            <label>
                Language Code:
                <select value={selectedLanguageCode} onChange={e => setSelectedLanguageCode(e.target.value)}>
                    <option value="en-AU">English (Australia)</option>
                    <option value="en-US">English (US)</option>
                </select>
            </label> */}

            {/* <TextToSpeech newAudio={newAudio} /> */}

            <div className="scanned-list">
                {scannedCustomers.length === 0 && <p className="unsuccessful">No Customer scanned</p>}
                {scannedCustomers.map(customer => (
                    <div key={customer.id}>
                        <p className="home fade">
                            Scanned: <span className="scanned-name">{customer.qrCode}</span>
                        </p>
                    </div>
                ))}

                <QrScanner onScan={handleScan} />

                {error && <p className="error">{error}</p>}
            </div>
        </div>
    );
}