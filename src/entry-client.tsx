import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const data = JSON.parse(document.getElementById('page-data')!.textContent!);
hydrateRoot(document.getElementById('root')!, <StrictMode><App data={data} /></StrictMode>);
