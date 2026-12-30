import React from 'react';
import ReactDOM from 'react-dom/client';
import { TowPage } from './subpages/TowPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import './style.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <TowPage />
    </ErrorBoundary>
  </React.StrictMode>
);
