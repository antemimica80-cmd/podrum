import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BackHeader from '../components/BackHeader.jsx';
import { dayList, eur, findTasting, capacity, TRANSFER_PRICE } from '../data/tastings.js';
import { useBookingDraft } from '../state/BookingDraft.jsx';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = findTasting(id);
  const { draft, openTasting, update } = useBookingDraft();

  useEffect(() => {
    if (draft.tastingId !== id) openTasting(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (draft.tastingId !== id) return null;

  const days = dayList();
  const cap = capacity(t);
  const slot = t.slots[draft.slotIdx] || t.slots[0];
  const day = days[draft.dayIdx];
  const whenText = `${day.dow} ${day.num} Aug · ${slot.time}`;

  const lines = [{ k: `${eur(t.price)} × ${draft.guests} guest${draft.guests > 1 ? 's' : ''}`, v: eur(t.price * draft.guests) }];
  if (draft.transfer) lines.push({ k: `Return transfer × ${draft.guests}`, v: eur(TRANSFER_PRICE * draft.guests) });
  const total = t.price * draft.guests + (draft.transfer ? TRANSFER_PRICE * draft.guests : 0);

  function cellStyle(on) {
    return {
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
      borderRadius: 'var(--radius-md)', border: `1px solid ${on ? 'var(--color-accent)' : 'var(--color-divider)'}`,
      boxShadow: on ? 'inset 0 0 0 1px var(--color-accent)' : 'none', color: on ? 'var(--color-accent-700)' : 'inherit',
      background: on ? 'color-mix(in srgb,var(--color-accent) 9%,transparent)' : 'transparent',
    };
  }

  return (
    <div className="screen">
      <BackHeader title="Reserve" subtitle="Step 1 of 2 · date, time, guests" onBack={() => navigate(`/tasting/${id}`)} />
      <div className="pd-scroll" style={{ flex: 1, padding: '16px 22px 128px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 19, lineHeight: 1.2 }}>{t.title}</div>
        <div style={{ fontSize: 12, marginTop: 4, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{t.winery} · {t.place}</div>

        <h6 style={{ margin: '22px 0 9px' }}>Date · August</h6>
        <div className="pd-row" style={{ display: 'flex', gap: 7, overflowX: 'auto', paddingBottom: 2 }}>
          {days.map((d, i) => (
            <div key={d.dow + d.num} onClick={() => update({ dayIdx: i })} style={{ ...cellStyle(draft.dayIdx === i), width: 58, flex: 'none', padding: '8px 0' }}>
              <div style={{ fontSize: 9.5, letterSpacing: '.1em', textTransform: 'uppercase', opacity: 0.6 }}>{d.dow}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 19, lineHeight: 1.1, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{d.num}</div>
              <div style={{ fontSize: 9, opacity: 0.55, marginTop: 2 }}>{d.foot}</div>
            </div>
          ))}
        </div>

        <h6 style={{ margin: '22px 0 9px' }}>Time</h6>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {t.slots.map((sl, i) => (
            <div
              key={sl.time}
              onClick={() => (sl.full ? null : update({ slotIdx: i }))}
              style={{ ...cellStyle(!sl.full && draft.slotIdx === i), padding: '11px 0', gap: 2, cursor: sl.full ? 'not-allowed' : 'pointer', opacity: sl.full ? 0.4 : 1 }}
            >
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: 15, fontVariantNumeric: 'tabular-nums' }}>{sl.time}</span>
              <span style={{ fontSize: 10.5, opacity: 0.62 }}>{sl.full ? 'Fully booked' : `${sl.left} left`}</span>
            </div>
          ))}
        </div>

        <h6 style={{ margin: '22px 0 9px' }}>Guests</h6>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '10px 12px' }}>
          <div>
            <div style={{ fontSize: 13.5 }}>Adults</div>
            <div style={{ fontSize: 11, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)' }}>{t.size} · {slot.left} left at {slot.time}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button className="btn btn-icon btn-secondary" style={{ fontSize: 19, lineHeight: 1 }} onClick={() => update({ guests: Math.max(1, draft.guests - 1) })}>−</button>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 19, minWidth: 18, textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}>{draft.guests}</div>
            <button className="btn btn-icon btn-secondary" style={{ fontSize: 19, lineHeight: 1 }} onClick={() => update({ guests: Math.min(cap, draft.guests + 1) })}>+</button>
          </div>
        </div>

        <div
          onClick={() => update({ transfer: !draft.transfer })}
          style={{
            display: 'flex', gap: 11, alignItems: 'flex-start', marginTop: 12, padding: 12, cursor: 'pointer', borderRadius: 'var(--radius-md)',
            border: `1px solid ${draft.transfer ? 'var(--color-accent)' : 'var(--color-divider)'}`,
            background: draft.transfer ? 'color-mix(in srgb,var(--color-accent) 7%,transparent)' : 'transparent',
          }}
        >
          <span className="radio" style={{ pointerEvents: 'none', marginTop: 2 }}>
            <input type="checkbox" checked={draft.transfer} readOnly /><span className="dot" />
          </span>
          <div>
            <div style={{ fontSize: 13.5 }}>Return transfer from {t.pickup}</div>
            <div style={{ fontSize: 11.5, marginTop: 3, lineHeight: 1.5, color: 'color-mix(in srgb,var(--color-text) 58%,transparent)' }}>
              Shared van, collects you 40 minutes before. {eur(TRANSFER_PRICE)} per guest.
            </div>
          </div>
        </div>

        <h6 style={{ margin: '24px 0 2px' }}>Summary</h6>
        <table className="table" style={{ fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>
          <tbody>
            {lines.map((l) => (
              <tr key={l.k}><td style={{ paddingLeft: 0 }}>{l.k}</td><td style={{ paddingRight: 0, textAlign: 'right' }}>{l.v}</td></tr>
            ))}
            <tr>
              <td style={{ paddingLeft: 0, borderBottom: 0, fontFamily: 'var(--font-heading)', fontSize: 16 }}>Total</td>
              <td style={{ paddingRight: 0, borderBottom: 0, textAlign: 'right', fontFamily: 'var(--font-heading)', fontSize: 16 }}>{eur(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="sticky-bottom" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ fontVariantNumeric: 'tabular-nums' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, lineHeight: 1 }}>{eur(total)}</div>
          <div style={{ fontSize: 10.5, color: 'color-mix(in srgb,var(--color-text) 45%,transparent)' }}>{whenText}</div>
        </div>
        <button className="btn btn-primary" style={{ flex: 1, minHeight: 44, fontSize: 15 }} onClick={() => navigate(`/tasting/${id}/checkout`)}>Continue</button>
      </div>
    </div>
  );
}
