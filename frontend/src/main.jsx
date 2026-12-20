import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/playfair-display';
import './styles/original.css';
import './styles/overrides.css';
import './styles/lv.css';
import App from './App';
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
