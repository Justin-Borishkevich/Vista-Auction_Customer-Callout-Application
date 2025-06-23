import React, { useState } from "react";
import QrScanner from "../components/QrScanner";
import styles from "./CustomerView.module.css";

export default function CustomerView() {
    const [scannedCustomers, setScannedCustomers] = useState([]);
    const [error, setError] = useState(null);

    const addCustomerToUI = (qrCode) => {
        const id = Date.now();
        setScannedCustomers((prev) => [{ id, qrCode }, ...prev]);
        return id;
    };

    const removeCustomerFromUI = (id) => {
        setScannedCustomers((prev) => prev.filter((customer) => customer.id !== id));
    };

    // const saveCustomerToDB = async (qrCode) => {
    //     try {
    //         const response = await fetch('http://localhost:5000/api/customers', {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify({ customerName: qrCode }),
    //         });
    //         if (!response.ok) {
    //             throw new Error('Failed to save customer');
    //         }
    //         // Optionally process response if needed
    //     } catch (err) {
    //         setError(err.message);
    //     }
    // };

    const handleScan = (qrCode) => {
        const id = addCustomerToUI(qrCode);
        // saveCustomerToDB(qrCode);
        setTimeout(() => removeCustomerFromUI(id), 20000);
    };

    return (
        <div>
            <div className={styles["scanned-list"]}>
                {scannedCustomers.length === 0 && <p className={styles.unsuccessful}>Welcome to <span className={styles.logo}><span className={styles.orange}>Vista</span> Auction!</span></p>}
                {scannedCustomers.map((customer) => (
                    <p className={styles["customer", "fade"]} key={customer.id}>
                        <span className={styles["scanned-name"]}>{customer.qrCode}</span>
                    </p>
                ))}
            </div>
            <QrScanner onScan={handleScan} />
        </div>
    );
}