import { useState, useEffect } from 'react';
import "./Customers.css";

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Utility: Format dates in Eastern Time
function formatDateWithTimeZone(dateString) {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
        timeZone: 'America/New_York',
        dateStyle: 'medium',
        timeStyle: 'short'
    });
}


// Component
export default function Customers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchCustomers() {
            try {
                const res = await fetch(`${API_BASE_URL}/api/customers`);
                if (!res.ok) throw new Error('Failed to fetch customers');
                const data = await res.json();
                setCustomers(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(err.message);
                console.error('Customer fetch error: ', err);
            } finally {
                setLoading(false);
            }
        }

        fetchCustomers();
    }, []);

    return (
        <div className='customer-container'>
            <div class="list-header">
                <p>Name</p>
                <p>Audio</p>
                <p>Created</p>
            </div>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}

            <ul className='customer-grid-list'>
                {customers.map(c => (
                    <li className="customer-row" key={c._id}>
                        <span className="customer-name">{c.name}</span>
                        <span className="customer-audio">
                            {c.audio_base64 ? <audio controls controlsList="nodownload noplaybackrate noremoteplayback nofullscreen" src={`data:audio/mp3;base64,${c.audio_base64}`} /> : 'No Audio'}
                        </span>
                        <span className="customer-date">{formatDateWithTimeZone(c.created_at)}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}