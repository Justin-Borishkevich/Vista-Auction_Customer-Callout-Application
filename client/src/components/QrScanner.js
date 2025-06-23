import React, { useEffect, useRef } from "react";

export default function QrScanner({ onScan }) {
    const QrScanRef = useRef(''); // Ref keeps value between renders without causing re-render
    const clearTimerRef = useRef(null);

    useEffect(() => {
        function handleKeyDown(e) {

            // If printable char, append
            if (/^[\x20-\x7E]$/.test(e.key)) {
                QrScanRef.current += e.key;
            }

            // If Enter key, process scan
            if (e.keyCode === 13 && QrScanRef.current.length > 0) {
                onScan(QrScanRef.current);
                QrScanRef.current = ''; // Reset after scan
                clearTimeout(clearTimerRef.current);
            }

            // Set Timeout to clear variable
            clearTimeout(clearTimerRef.current);
            clearTimerRef.current = setTimeout(() => {
                QrScanRef.current = '';
            }, 500);

        }

        // Add event listener to page for keydown
        document.addEventListener('keydown', handleKeyDown)

        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onScan]);

    return null;
}