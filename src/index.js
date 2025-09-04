import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Landing from './Landing/Landing.js';
import reportWebVitals from './reportWebVitals';
import Auth from './Auth/Auth.js';
import Documents from './Documents/Documents.js';
import Contacts from './Contacts/Contacts.js';
import About from './About/About.js';

import { BrowserRouter, Routes, Route  } from 'react-router-dom';
import Reg from './Reg/Reg.js';
import Lk from './Lk/Lk.js';
import NewsDetail from './NewsDetail/NewsDetail.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/docs" element={<Documents />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/registration" element={<Reg />} />
        <Route path="/lk" element={<Lk />} />
        <Route path="/news/:slug" element={<NewsDetail />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
