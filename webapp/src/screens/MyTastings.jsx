import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { TASTINGS, eur, findTasting } from '../data/tastings.js';
import { useApp } from '../state/AppState.jsx';
import { useBookingDraft } from '../state/BookingDraft.jsx';

export default function MyTastings() {
  const navigate = useNavigate();
  const { bookings, favorites } = useApp();
  const { openTasting } = useBookingDraft();

  const saved = useMemo(() => {
    const favIds = Object.keys(favorites).filter((k) => favorites[k]);
    return favIds.length > 0
      ? TASTINGS.filter((t) => favorites[t.id])
      : [findTasting('bogdanusa'), findTasting('grasevina')];
  }, [favorites]);

  function open(id) {
    openTasting(id);
    navigate(`/tasting/${id}`);
  }

  return (
    <div className="screen">
      <div style={{ padding: '24px 22px 12px', borderBottom: '1px solid var(--color-divider)' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 28 }}>My tastings</div>
      </div>
      <div className="pd-scroll" style={{ flex: 1, padding: '16px 22px 96px' }}>
        {bookings.length > 0 ? (
          <div>
            <h6 style={{ margin: '0 0 11px' }}>Upcoming</h6>
            {bookings.map((b) => (
              <div key={b.ref} className="card elev-sm" style={{ marginBottom: 12, gap: 5 }}>
                <div className="card-kicker">{b.when}</div>
                <div className="card-title">{b.title}</div>
                <div style={{ fontSize: 12, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{b.winery} · {b.guestLabel}{b.transferSuffix}</div>
                <div className="card-meta" style={{ justifyContent: 'space-between', marginTop: 2 }}>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>{b.ref}</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-heading)', fontSize: 14, color: 'var(--color-text)' }}>{b.total}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ padding: '44px 0', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20 }}>Nothing booked yet</div>
            <div style={{ fontSize: 13, marginTop: 8, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>Tickets, cellar addresses and pickup times will live here.</div>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/')}>Browse tastings</button>
          </div>
        )}

        <h6 style={{ margin: '22px 0 4px' }}>Saved</h6>
        <div style={{ borderTop: '1px solid var(--color-divider)' }}>
          {saved.map((s) => (
            <div key={s.id} onClick={() => open(s.id)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0', borderBottom: '1px solid var(--color-divider)', cursor: 'pointer' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15 }}>{s.title}</div>
                <div style={{ fontSize: 11.5, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)', fontVariantNumeric: 'tabular-nums' }}>{s.region} · {eur(s.price)}</div>
              </div>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.6"><path d="m10 6 6 6-6 6" /></svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
