import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HOST_TODAY = [
  { time: '11:00', who: 'Whitfield · 2', note: 'English · transfer from Rovinj', seats: '2 / 8' },
  { time: '14:30', who: 'Bauer · 4', note: 'German · one not drinking', seats: '4 / 8' },
  { time: '17:00', who: 'Rossi · 6', note: 'Italian · birthday', seats: '6 / 8' },
  { time: '19:30', who: 'Closed', note: 'Family supper', seats: '—' },
];

const HOST_CAPS = [
  { name: 'Cellar table', label: '8 seats · 6 booked', pct: 75 },
  { name: 'Courtyard', label: '12 seats · 4 booked', pct: 33 },
  { name: 'Harvest walk', label: '6 seats · 6 booked', pct: 100 },
];

const HOST_STATS = [
  { k: 'Guests hosted', v: '186' },
  { k: 'Earned', v: '€6 840' },
  { k: 'Average party', v: '3.4' },
  { k: 'Rating', v: '4.9' },
];

export default function Host() {
  const navigate = useNavigate();
  const [requestOpen, setRequestOpen] = useState(true);
  const [slotClosed, setSlotClosed] = useState(false);

  return (
    <div className="screen">
      <div style={{ padding: '24px 22px 12px', borderBottom: '1px solid var(--color-divider)' }}>
        <div
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'color-mix(in srgb,var(--color-text) 45%,transparent)', marginBottom: 12 }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m14 6-6 6 6 6" /></svg>
          Guest app
        </div>
        <div style={{ fontSize: 9.5, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>Podrum for wineries</div>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 27, marginTop: 4 }}>Dvor Brajković</div>
        <div style={{ fontSize: 11.5, marginTop: 5, color: 'color-mix(in srgb,var(--color-text) 52%,transparent)', fontVariantNumeric: 'tabular-nums' }}>Thursday, 13 Aug · 14 guests booked · €512</div>
      </div>
      <div className="pd-scroll" style={{ flex: 1, padding: '16px 22px 40px' }}>
        <h6 style={{ margin: '0 0 4px' }}>Today</h6>
        <table className="table" style={{ fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>
          <thead><tr><th style={{ paddingLeft: 0 }}>Time</th><th>Party</th><th style={{ paddingRight: 0, textAlign: 'right' }}>Seats</th></tr></thead>
          <tbody>
            {HOST_TODAY.map((h) => (
              <tr key={h.time}>
                <td style={{ paddingLeft: 0, fontFamily: 'var(--font-heading)', fontSize: 14.5 }}>
                  {h.time === '19:30' && slotClosed ? <span style={{ textDecoration: 'line-through', opacity: 0.5 }}>{h.time}</span> : h.time}
                </td>
                <td>{h.who}<div style={{ fontSize: 10.5, color: 'color-mix(in srgb,var(--color-text) 48%,transparent)' }}>{h.note}</div></td>
                <td style={{ paddingRight: 0, textAlign: 'right' }}>{h.seats}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {requestOpen ? (
          <>
            <h6 style={{ margin: '22px 0 10px' }}>Needs you</h6>
            <div className="card elev-sm" style={{ gap: 6 }}>
              <div className="card-kicker">Group of 11 · Saturday 16:30</div>
              <div className="card-title" style={{ fontSize: 16 }}>Over your table of eight</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.55, color: 'color-mix(in srgb,var(--color-text) 70%,transparent)' }}>
                Milan R. asks for eleven. Two tables in the courtyard would fit — quote or decline?
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setRequestOpen(false)}>Send quote</button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setRequestOpen(false)}>Decline</button>
              </div>
            </div>
          </>
        ) : null}

        <h6 style={{ margin: '22px 0 9px' }}>Seats and capacity</h6>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {HOST_CAPS.map((c) => (
            <div key={c.name} style={{ border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '11px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 15 }}>{c.name}</span>
                <span style={{ fontSize: 11.5, fontVariantNumeric: 'tabular-nums', color: 'color-mix(in srgb,var(--color-text) 52%,transparent)' }}>{c.label}</span>
              </div>
              <div style={{ height: 3, marginTop: 9, background: 'var(--color-neutral-300)', borderRadius: 2 }}>
                <div style={{ height: 3, borderRadius: 2, background: 'var(--color-accent)', width: `${c.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <h6 style={{ margin: '22px 0 4px' }}>This month</h6>
        <table className="table" style={{ fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>
          <tbody>
            {HOST_STATS.map((s) => (
              <tr key={s.k}><td style={{ paddingLeft: 0, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{s.k}</td><td style={{ paddingRight: 0, textAlign: 'right', fontFamily: 'var(--font-heading)', fontSize: 15 }}>{s.v}</td></tr>
            ))}
          </tbody>
        </table>
        <button className="btn btn-secondary btn-block" style={{ marginTop: 16 }} disabled={slotClosed} onClick={() => setSlotClosed(true)}>
          {slotClosed ? '19:30 slot closed' : 'Close 19:30 slot today'}
        </button>
      </div>
    </div>
  );
}
