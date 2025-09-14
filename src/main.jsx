import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // for dropdowns, navbar toggle, etc.
import { BrowserRouter } from 'react-router-dom';  // ✅ import router

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>   {/* ✅ provide router context */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
