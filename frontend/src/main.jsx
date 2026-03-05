import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider } from './context/AppContext';
import App from './App';
import './index.css';

/*
 * Entry point — wraps the app with:
 *   - StrictMode: highlights potential problems in development
 *   - AppProvider: provides global state (user, cart) to all components
 */
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AppProvider>
            <App />
        </AppProvider>
    </StrictMode>
);
