import { useState, useEffect } from 'react';
import "./ScanLogs.css";

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Utility: Format dates in Eastern Time
function formatDateWithTimeZone(dateString) {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
        timeZone: 'America/New_York',
        dateStyle: 'medium',
        timeStyle: 'medium'
    });
}


// Component
export default function ScanLogs() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchLogs() {
            try {
                const res = await fetch(`${API_BASE_URL}/api/scan-logs`);
                if (!res.ok) throw new Error('Failed to fetch logs');
                const data = await res.json();
                setLogs(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(err.message);
                console.error('Scan log fetch error: ', err);
            } finally {
                setLoading(false);
            }
        }

        fetchLogs();
    }, []);

    return (
        <div className='log-container'>
            <p className="heading">Scan Log History</p>

            <ul className='log-grid-list'>
                {logs.map((log) => (
                    <li className="log-row" key={log.scanned_at}>
                        <span className="log-name">{log.name}</span>
                        <span className="divider">|</span>
                        <span className="log-date">{formatDateWithTimeZone(log.scanned_at)}</span>
                    </li>
                ))}
            </ul>

            <span className='status'>
                {loading && <p>Loading...</p>}
                {error && <p className='error'>Error: {error}</p>}
            </span>
        </div>
    );
}