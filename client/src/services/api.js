export async function scanCustomer(customerName, voiceProfile = 'en-AU-Chirp-HD-D', languageCode = 'en-AU') {
    const response = await fetch('http://localhost:5000/api/customers/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerName, voiceProfile, languageCode })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Scan failed');
    return data;
}