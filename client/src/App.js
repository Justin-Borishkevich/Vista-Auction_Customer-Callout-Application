import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Customers from './pages/Customers';
import CustomerView from './pages/CustomerView';
import './App.css';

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
      </main>
    </div>
  );
}

export default App;
