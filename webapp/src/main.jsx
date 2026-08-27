import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './layout.css'
import App from './App.jsx'
import { AppProvider } from './state/AppState.jsx'
import { BookingDraftProvider } from './state/BookingDraft.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <BookingDraftProvider>
          <App />
        </BookingDraftProvider>
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
