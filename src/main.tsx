import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '@fontsource/caveat/700.css';
import '@fontsource/patrick-hand/400.css';
import './styles/global.css';
import './styles/design.css';
import './styles/card.css';
import './styles/desk.css';
import './styles/pixel.css';
import './styles/pixel-page.css';
import './styles/sketch.css';
import './styles/notebook.css';
import './styles/notebook-motion.css';
import './styles/page-turn.css';
import './styles/freedom-wall.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
