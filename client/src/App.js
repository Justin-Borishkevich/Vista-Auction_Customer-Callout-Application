import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Customers from './pages/Customers';
import CustomerView from './pages/CustomerView';
import './App.css';

import Axios from 'axios';
import { useEffect, useRef, useState } from "react";



function App() {
  return (
    <Router>
      <Routes>
        {/* Routes with full app structure */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/customers" element={<Customers />} />
        </Route>

        {/* Route without full app structure */}
        <Route path="/customerView" element={<CustomerView />} />
      </Routes>
    </Router>
  );
}

function AppLayout() {
  const [text, setText] = useState()
  const [audioSrc, setAudioSrc] = useState(null)

  const handleSynthesize = async () => {
    const response = await Axios.post('http://localhost:5000/synthesize', {
      text,
    });
    const audioSrc = `data:audio/mp3;base64,${response.data.audioContent}`
    setAudioSrc(audioSrc)
  }

  return (
    <div className='App'>
      <header className='App-header'>
        <h1>Customer Callout App</h1>
        <nav>
          <Link to='/'>Home</Link> |{" "}
          <Link to='/customers'>Customers</Link> |{" "}
          <Link to='/customerview'>Customer View</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customerview" element={<CustomerView />} />
        </Routes>
        <div className='App'>
          <h2>Text to Speech</h2>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder='Enter Text'></textarea>
          <br />
          <button onClick={handleSynthesize}>synthesize</button>
          <br />
          {audioSrc && <audio controls src={audioSrc} />}
        </div>
      </main>
    </div>
  );
}

export default App;
