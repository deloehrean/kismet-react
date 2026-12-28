import './assets/main.scss';

import React from 'react';

import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from 'src/app/App';
import { finishOpening } from 'src/lib/opening';

if (window.location.hash) {
  finishOpening();
  document.body.classList.add('pw-compact');
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
