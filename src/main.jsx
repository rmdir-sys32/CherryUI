import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { PostHogProvider } from 'posthog-js/react'

const options = {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    defaults: '2025-05-24',
    capture_exceptions: true,
    debug: import.meta.env.MODE === 'development',
}

const posthogKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {posthogKey ? (
            <PostHogProvider apiKey={posthogKey} options={options}>
                <App />
            </PostHogProvider>
        ) : (
            <App />
        )}
    </React.StrictMode>,
)
