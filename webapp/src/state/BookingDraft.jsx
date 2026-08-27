import { createContext, useContext, useState, useCallback } from 'react';

// Holds the in-progress date/time/guest/transfer/payment choices for
// whichever tasting the guest currently has open — mirrors the prototype's
// `open()` reset (slotIdx 1, guests 2, transfer off, day 0) so every tasting
// starts from the same defaults when a guest taps into it.
const DraftContext = createContext(null);

const DEFAULTS = { tastingId: null, dayIdx: 0, slotIdx: 1, guests: 2, transfer: false, pay: 'card' };

export function BookingDraftProvider({ children }) {
  const [draft, setDraft] = useState(DEFAULTS);

  const openTasting = useCallback((id) => {
    setDraft({ ...DEFAULTS, tastingId: id });
  }, []);

  const update = useCallback((patch) => {
    setDraft((d) => ({ ...d, ...patch }));
  }, []);

  return (
    <DraftContext.Provider value={{ draft, openTasting, update }}>
      {children}
    </DraftContext.Provider>
  );
}

export function useBookingDraft() {
  const ctx = useContext(DraftContext);
  if (!ctx) throw new Error('useBookingDraft must be used within BookingDraftProvider');
  return ctx;
}
