import { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext(null);

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState(() => loadJSON('podrum.favorites', {}));
  const [bookings, setBookings] = useState(() => loadJSON('podrum.bookings', []));

  useEffect(() => {
    localStorage.setItem('podrum.favorites', JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    localStorage.setItem('podrum.bookings', JSON.stringify(bookings));
  }, [bookings]);

  function toggleFavorite(id) {
    setFavorites((f) => ({ ...f, [id]: !f[id] }));
  }

  function addBooking(booking) {
    setBookings((b) => [booking, ...b]);
  }

  return (
    <AppContext.Provider value={{ favorites, toggleFavorite, bookings, addBooking }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
