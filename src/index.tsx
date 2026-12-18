import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';
import StoreProvider from './components/StoreProvider';
import './index.css';

const root = document.getElementById('app');
if (!root) throw new Error('Missing #app element');

createRoot(root).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>
);
