import { useEffect, useRef } from "react";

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
                const processed  = processName(QrScanRef.current);

                if (processed) {
                    onScan(processed);
                }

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

    function processName(input) {
        const trimmed = input.trim();

        // Exlude QR Codes from items, gaylords, and location ID's
        const excludedPatters = [
            /^CLT1-\d+-\d+-\d+-\d+$/,
            /^CLT1-GL-\d+$/,
            /^VALPN-\d+$/
        ];

        if (excludedPatters.some(pattern => pattern.test(trimmed))) {
            return null
        }

        // Remove all digits from the input
        const noNumbers = trimmed.replace(/\d+/g, '').trim();

        // If no letters remain, return null
        if (!/[a-zA-Z]/.test(noNumbers)) {
            return null;
        }

        // Split into words
        const words = noNumbers.split(/\s+/);

        if (words.length === 0) return null;

        // Convert each word into title case
        const titleCased = words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

        // If only one word, return it
        if (titleCased.length === 1) {
            return titleCased[0];
        }

        // If multiple words, return "First L."
        const first = titleCased[0];
        const lastInitial = titleCased[1].charAt(0);
        return `${first} ${lastInitial}.`;
    }

    return null;
}