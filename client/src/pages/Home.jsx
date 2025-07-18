import { useState } from "react";
import QrScanner from "../components/QrScanner";
import { scanCustomer } from "../services/api";
import FullscreenButton from "../components/FullscreenButton";
import "./Home.css";

export default function Home() {
    const [scannedCustomers, setScannedCustomers] = useState([]);
    const [error, setError] = useState(null);
    const [selectedVoiceProfile, setSelectedVoiceProfile] = useState('en-AU-Chirp-HD-D');
    const [selectedLanguageCode, setSelectedLanguageCode] = useState('en-AU');


    const voiceOptions = [
        {
            label: "Australian Male (Chirp)",
            voiceProfile: "en-AU-Chirp-HD-D",
            languageCode: "en-AU"
        },
        {
            label: "US Male (Wavenet)",
            voiceProfile: "en-US-Wavenet-D",
            languageCode: "en-US"
        },
        {
            label: "US Male 3",
            voiceProfile: "en-US-Polyglot-1",
            languageCode: "en-US"
        },
        {
            label: "US Male 4",
            voiceProfile: "en-US-Chirp3-HD-Umbriel",
            languageCode: "en-US"
        },
        {
            label: "US Male 5",
            voiceProfile: "en-US-Chirp3-HD-Orus",
            languageCode: "en-US"
        }
        // ,
        // {
        //     label: "RU Male",
        //     voiceProfile: "ru-RU-Standard-D",
        //     languageCode: "ru-RU"
        // },
        // {
        //     label: "DO NOT USE (AA)",
        //     voiceProfile: "en-US-Chirp3-HD-Zubenelgenubi",
        //     languageCode: "en-US"
        // },
        // {
        //     label: "DO NOT USE (AA2)",
        //     voiceProfile: "en-US-Chirp3-HD-Sadachbia",
        //     languageCode: "en-US"
        // },
        // {
        //     label: "DO NOT USE (IN)",
        //     voiceProfile: "hi-IN-Chirp3-HD-Orus",
        //     languageCode: "hi-IN"
        // },
        // {
        //     label: "DO NOT USE (IN2)",
        //     voiceProfile: "ta-IN-Chirp3-HD-Alnilam",
        //     languageCode: "ta-IN"
        // },
        // {
        //     label: "Japan",
        //     voiceProfile: "ja-JP-Chirp3-HD-Charon",
        //     languageCode: "ja-JP"
        // },
    ];


    const handleScan = async (qrCode) => {
        const id = Date.now();
        setScannedCustomers((prev) => [{ id, qrCode }, ...prev]);
        setTimeout(() => setScannedCustomers(prev => prev.filter(c => c.id !== id)), 5000);

        try {
            const data = await scanCustomer(qrCode, selectedVoiceProfile, selectedLanguageCode);
            const audio = `data:audio/mp3;base64,${data.audio}`;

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
        <div className="homepage">
            <FullscreenButton className={"fullscreen-btn"} />
            <h2>Welcome to the QR Customer App!</h2>

            <label className="voice-options-label">
                Voice:
                <select
                    className="voice-options"
                    value={selectedVoiceProfile}
                    onChange={e => {
                        const selected = voiceOptions.find(opt => opt.voiceProfile === e.target.value);
                        setSelectedVoiceProfile(selected.voiceProfile);
                        setSelectedLanguageCode(selected.languageCode);
                    }}
                >
                    {voiceOptions.map(option => (
                        <option key={option.voiceProfile} value={option.voiceProfile}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </label>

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