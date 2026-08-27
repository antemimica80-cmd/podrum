import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ImageSlot from '../components/ImageSlot.jsx';
import { MAP_PINS, eur, findTasting } from '../data/tastings.js';
import { useBookingDraft } from '../state/BookingDraft.jsx';

export default function MapScreen() {
  const navigate = useNavigate();
  const { openTasting } = useBookingDraft();
  const [pickId, setPickId] = useState('grk');
  const pick = useMemo(() => findTasting(pickId), [pickId]);

  function open(id) {
    openTasting(id);
    navigate(`/tasting/${id}`);
  }

  return (
    <div className="screen" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <ImageSlot label="Drop a map of the Croatian coast" style={{ width: '100%', height: '100%' }} />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(243,242,242,.55),rgba(243,242,242,.1) 30%,rgba(243,242,242,.9))', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', padding: '20px 22px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button className="btn btn-icon btn-secondary" style={{ background: 'rgba(243,242,242,.9)' }} onClick={() => navigate(-1)} aria-label="Back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m14 6-6 6 6 6" /></svg>
        </button>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 21, background: 'rgba(243,242,242,.9)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>Tastings near Split</div>
      </div>

      <div style={{ position: 'relative', flex: 1 }}>
        {MAP_PINS.map((p) => {
          const t = findTasting(p.id);
          const on = pickId === p.id;
          return (
            <div
              key={p.id}
              onClick={() => setPickId(p.id)}
              style={{
                position: 'absolute', top: p.top, left: p.left, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
                cursor: 'pointer', padding: '5px 9px', borderRadius: 'var(--radius-md)',
                border: `1px solid ${on ? 'var(--color-accent)' : 'var(--color-divider)'}`,
                background: on ? 'var(--color-accent-100)' : 'rgba(243,242,242,.94)',
                boxShadow: 'var(--shadow-sm)', color: on ? 'var(--color-accent-800)' : 'var(--color-text)',
              }}
            >
              <span style={{ fontSize: 10, letterSpacing: '.08em', textTransform: 'uppercase' }}>{t.region}</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>{eur(t.price)}</span>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'relative', padding: '0 16px 96px' }}>
        <div onClick={() => open(pick.id)} className="card elev-md" style={{ cursor: 'pointer', background: 'var(--color-bg)', gap: 6 }}>
          <div className="card-kicker">{pick.region} · {pick.dist}</div>
          <div className="card-title">{pick.title}</div>
          <div style={{ fontSize: 12, color: 'color-mix(in srgb,var(--color-text) 58%,transparent)' }}>{pick.winery} · {pick.dur} · {pick.size}</div>
          <div className="card-meta" style={{ justifyContent: 'space-between' }}>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>Next {pick.slots[0].time} · {pick.slots[0].left.replace(' seats', '').replace(' seat', '')} left</span>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 15, color: 'var(--color-text)', fontVariantNumeric: 'tabular-nums' }}>{eur(pick.price)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
