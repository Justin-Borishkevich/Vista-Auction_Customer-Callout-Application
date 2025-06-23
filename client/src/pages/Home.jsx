import React, { useState } from "react";
import QrScanner from "../components/QrScanner";
import "./Home.css";

export default function Home() {
    const [scannedCustomers, setScannedCustomers] = useState([]);
    const [error, setError] = useState(null);

    const addCustomerToUI = (qrCode) => {
        const id = Date.now();
        setScannedCustomers((prev) => [...prev, { id, qrCode }]);
        return id;
    };

    const removeCustomerFromUI = (id) => {
        setScannedCustomers((prev) => prev.filter((customer) => customer.id !== id));
    };

    const saveCustomerToDB = async (qrCode) => {
        try {
            const response = await fetch('http://localhost:5000/api/customers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ customerName: qrCode }),
            });
            if (!response.ok) {
                throw new Error('Failed to save customer');
            }
            // Optionally process response if needed
        } catch (err) {
            setError(err.message);
        }
    };

    const handleScan = (qrCode) => {
        const id = addCustomerToUI(qrCode);
        saveCustomerToDB(qrCode);
        setTimeout(() => removeCustomerFromUI(id), 5000);
    };
    return (
        <div>
            <h2>Welcome to the QR Customer App!</h2>
            <div className="scanned-list">
                {scannedCustomers.length === 0 && <p className="unsuccessful">No Customer scanned</p>}
                {scannedCustomers.map((customer) => (
                    <p className="home fade" key={customer.id}>
                        Scanned: <span className="scanned-name">{customer.qrCode}</span>
                    </p>
                ))}
            </div>
            <QrScanner onScan={handleScan} />
        </div>
    );
}