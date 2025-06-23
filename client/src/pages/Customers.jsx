import React, { useState, useEffect } from 'react';
import "./Customers.css";

export default function Customers() {
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/customers')
            .then(res => res.json())
            .then(data => setCustomers(data))
            .catch(err => console.error("Failed to fetch customers:", err));
    }, []);

    return (
        <div className='customer-container'>
            <h2>Customer List</h2>
            <ul className='customer-list'>
                {customers.map(c => (
                    <li key={c._id}>{c.name} | {formatDateWithTimeZone(c.created_at)}</li>
                ))}
                <li>Fake Customer {formatDateWithTimeZone('2025-06-20 20:47:12.375835')}</li>
                <li>Fake Customer {formatDateWithTimeZone('2025-06-23 13:05:06.1249')}</li>
                <li>Fake Customer</li>
                <li>Fake Customer</li>
                <li>Fake Customer</li>pos
                <li>Fake Customer</li>
                <li>Fake Customer</li>
            </ul>
        </div>
    );

    function formatDateWithTimeZone(dateString) {
        const date = new Date(dateString)
        return date.toLocaleString('en-US', {
            timeZone: 'America/New_York',
            dateStyle: 'medium',
            timeStyle: 'short'
        });
    }
}