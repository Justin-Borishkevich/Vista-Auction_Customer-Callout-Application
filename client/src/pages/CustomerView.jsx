import React, { useState, useEffect } from "react";
import QrScanner from "../components/QrScanner";
import TextToSpeech from "../components/TextToSpeech";
import styles from "./CustomerView.module.css";



export default function CustomerView() {
    const [scannedCustomers, setScannedCustomers] = useState([]);
    const [newAudio, setNewAudio] = useState(null)


    useEffect(() => {
        localStorage.removeItem('lastScannedCustomer');
    }, []);

    useEffect(() => {
        const storedCustomer = localStorage.getItem('lastScannedCustomer');
        if (storedCustomer) {
            const { qrCode, id, audio } = JSON.parse(storedCustomer);
            setScannedCustomers([{ id, qrCode }]);
            setNewAudio({ id, audio })
            setTimeout(() => removeCustomerFromUI(id), 20000);
        }
    }, []);

    useEffect(() => {
        const handleStorageChange = (event) => {
            if (event && event.key === 'lastScannedCustomer' && event.newValue) {
                const { qrCode, id, audio } = JSON.parse(event.newValue);
                addCustomerToUI(qrCode, id);
                setNewAudio({ id, audio })
                setTimeout(() => removeCustomerFromUI(id), 20000);
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => window.removeEventListener('storage', handleStorageChange)
    }, [])


    const addCustomerToUI = (qrCode, id = Date.now(id)) => {
        setScannedCustomers((prev) => [{ id, qrCode }, ...prev]);
        return id;
    };

    const removeCustomerFromUI = (id) => {
        setScannedCustomers((prev) => prev.filter((customer) => customer.id !== id));
    };

    return (
        <div>
            <TextToSpeech newAudio={newAudio} />
            <div className={styles["scanned-list"]}>
                {scannedCustomers.length === 0 && <p className={styles.unsuccessful}>Welcome to <span className={styles.logo}><span className={styles.orange}>Vista</span> Auction!</span></p>}
                {scannedCustomers.map((customer) => (
                    <p className={`${styles.customer} ${styles.fade}`} key={customer.id}>
                        <span className={styles["scanned-name"]}>{customer.qrCode}</span>
                    </p>
                ))}
            </div>
        </div>
    );
}