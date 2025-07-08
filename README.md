## 📦 Callout App
This is a Customer Callout application that displays customer names and calls them out loud when their QR codes are scanned.

- When a QR code containing a customer’s name is scanned on the Home page, the app:

  - Displays the scanned name.

  - Checks the PostgreSQL database for an existing user with that name.

  - If no user exists, it creates a new user record.

- When a new user is created:

  - The app sends a Text-to-Speech (TTS) request to Google’s TTS API to generate an audio recording of the name.

  - The Base64-encoded audio response is stored in a PostgreSQL table.

- After processing the QR code scan:

  - The scanned name is added to the browser’s local storage.

  - The app navigates to the Customer View page, where:

    - The customer’s name is displayed.

    - The TTS recording is played aloud to call out the customer.

## Set Up 

### Create .env
#### There are two .env files: 
1. `callout-app\client\.env`
2. `callout-app\server\.env`

#### Add to the Client .env
- Server IP `REACT_APP_API_URL=http://localhost:5000`

#### Add to the Server .env
- PostgreSQL Connection `DATABASE_URL=postgresql://username:password@db:5432/qrdb`
- Google Cloud API Key `GOOGLE_CLOUD_API_KEY=Your_key_here`
- Client IP `CLIENT_ORIGIN=http://localhost:3000`

### Starting the App
`docker-compose up --build`

### Shutting Down the App
`docker-compose down`
