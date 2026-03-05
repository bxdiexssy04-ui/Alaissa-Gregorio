import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Global CSS
import App from './App'; // <--- IDAGDAG MO ITO! Ito ang ini-import mo ang main App component

// Ito ang nagco-connect ng React app sa DOM (ang iyong HTML)
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App /> {/* <--- IDAGDAG MO ITO! Dito mo ire-render ang App component */}
  </React.StrictMode>
);

// Optional: reportWebVitals. Maaari mong iwanan ito kung default ng create-react-app.
// import reportWebVitals from './reportWebVitals';
// reportWebVitals();