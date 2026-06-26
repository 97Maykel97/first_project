import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './components/App.jsx';
import Cr from './components/Cr.jsx';
import Provider from './components/Provider.jsx';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<App />
		<Cr />
	</StrictMode>,
);
