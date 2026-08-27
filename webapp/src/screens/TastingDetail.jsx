import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ImageSlot from '../components/ImageSlot.jsx';
import { eur, findTasting, TRANSFER_PRICE } from '../data/tastings.js';
import { useApp } from '../state/AppState.jsx';
import { useBookingDraft } from '../state/BookingDraft.jsx';

export default function TastingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = findTasting(id);
  const { favorites, toggleFavorite } = useApp();
  const { draft, openTasting, update } = useBookingDraft();

  useEffect(() => {
    if (draft.tastingId !== id) openTasting(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isFav = !!favorites[t.id];
  const slotIdx = draft.tastingId === id ? draft.slotIdx : 1;
  const selectedSlot = t.slots[slotIdx] || t.slots[0];

  return (
    <div className="screen">
      <div className="pd-scroll" style={{ flex: 1, paddingBottom: 128 }}>
        <div style={{ position: 'relative' }}>
          <ImageSlot label="Winery photograph" style={{ height: 266 }} />
          <div style={{ position: 'absolute', top: 20, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', pointerEvents: 'none' }}>
            <button
              onClick={() => navigate(-1)}
              aria-label="Back"
              style={{ pointerEvents: 'auto', width: 38, height: 38, borderRadius: '50%', background: 'rgba(243,242,242,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-sm)', border: 'none' }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m14 6-6 6 6 6" /></svg>
            </button>
            <button
              onClick={() => toggleFavorite(t.id)}
              aria-label="Save"
              style={{ pointerEvents: 'auto', width: 38, height: 38, borderRadius: '50%', background: 'rgba(243,242,242,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-sm)', color: 'var(--color-accent)', border: 'none' }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5"><path d="M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.6 12 20 12 20Z" /></svg>
            </button>
          </div>
        </div>

        <div style={{ padding: '18px 22px 0' }}>
          <div style={{ fontSize: 9.5, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>{t.region} · {t.place} · {t.dist}</div>
          <h2 style={{ fontWeight: 400, fontSize: 28, lineHeight: 1.12, margin: '8px 0 0' }}>{t.title}</h2>
          <div onClick={() => navigate(`/tasting/${t.id}/winery`)} style={{ fontSize: 13, marginTop: 8, cursor: 'pointer', color: 'color-mix(in srgb,var(--color-text) 62%,transparent)' }}>
            Hosted by {t.host} at <span style={{ color: 'var(--color-accent)', textDecoration: 'underline', textUnderlineOffset: 3 }}>{t.winery}</span>
          </div>

          <div style={{ display: 'flex', marginTop: 16, borderTop: '1px solid var(--color-divider)', borderBottom: '1px solid var(--color-divider)' }}>
            {[{ k: 'Price', v: eur(t.price) }, { k: 'Length', v: t.dur }, { k: 'Table', v: t.size.replace(' guests', '') }].map((f) => (
              <div key={f.k} style={{ flex: 1, padding: '11px 0 11px 10px', borderLeft: '1px solid var(--color-divider)' }}>
                <div style={{ fontSize: 9, letterSpacing: '.14em', textTransform: 'uppercase', color: 'color-mix(in srgb,var(--color-text) 45%,transparent)' }}>{f.k}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15, marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>{f.v}</div>
              </div>
            ))}
          </div>

          <p style={{ margin: '16px 0 0', fontSize: 13.5, lineHeight: 1.68, textAlign: 'justify' }}>{t.long}</p>

          <h6 style={{ margin: '24px 0 2px' }}>In the glass · {t.wines.length} pours</h6>
          <table className="table" style={{ fontSize: 13 }}>
            <tbody>
              {t.wines.map((w) => (
                <tr key={w.name}>
                  <td style={{ paddingLeft: 0, fontFamily: 'var(--font-heading)', fontSize: 14.5 }}>{w.name}</td>
                  <td style={{ paddingRight: 0, fontSize: 12, textAlign: 'right', color: 'color-mix(in srgb,var(--color-text) 58%,transparent)' }}>{w.note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h6 style={{ margin: '24px 0 8px' }}>On the table</h6>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.62, color: 'color-mix(in srgb,var(--color-text) 78%,transparent)' }}>{t.food}</p>

          <h6 style={{ margin: '24px 0 8px' }}>Getting there</h6>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.62, borderLeft: '1px solid var(--color-accent)', paddingLeft: 12, color: 'color-mix(in srgb,var(--color-text) 78%,transparent)' }}>
            {t.transport} Add a return transfer when you book — {eur(TRANSFER_PRICE)} a guest, and nobody has to drive.
          </p>

          <h6 style={{ margin: '24px 0 9px' }}>Next available today</h6>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {t.slots.map((sl, i) => {
              const on = !sl.full && slotIdx === i;
              return (
                <div
                  key={sl.time}
                  onClick={() => (sl.full ? null : update({ slotIdx: i }))}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1,
                    cursor: sl.full ? 'not-allowed' : 'pointer', borderRadius: 'var(--radius-md)', padding: '8px 14px',
                    border: `1px solid ${on ? 'var(--color-accent)' : 'var(--color-divider)'}`,
                    boxShadow: on ? 'inset 0 0 0 1px var(--color-accent)' : 'none',
                    color: on ? 'var(--color-accent-700)' : 'inherit',
                    background: on ? 'color-mix(in srgb,var(--color-accent) 9%,transparent)' : 'transparent',
                    opacity: sl.full ? 0.4 : 1,
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14.5, fontVariantNumeric: 'tabular-nums' }}>{sl.time}</span>
                  <span style={{ fontSize: 10.5, opacity: 0.62 }}>{sl.full ? 'Full' : sl.left}</span>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: 11.5, marginTop: 11, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)' }}>{t.cancel} · {t.langs}</div>
        </div>
      </div>

      <div className="sticky-bottom" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ fontVariantNumeric: 'tabular-nums' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, lineHeight: 1 }}>{eur(t.price)}</div>
          <div style={{ fontSize: 10.5, color: 'color-mix(in srgb,var(--color-text) 45%,transparent)' }}>per guest · {selectedSlot.time}</div>
        </div>
        <button className="btn btn-primary" style={{ flex: 1, minHeight: 44, fontSize: 15 }} onClick={() => navigate(`/tasting/${t.id}/book`)}>Reserve</button>
      </div>
    </div>
  );
}
