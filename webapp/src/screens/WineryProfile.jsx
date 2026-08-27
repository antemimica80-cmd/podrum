import { useNavigate, useParams } from 'react-router-dom';
import ImageSlot from '../components/ImageSlot.jsx';
import { eur, findTasting } from '../data/tastings.js';

export default function WineryProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = findTasting(id);

  const tastingsHere = [
    { title: t.title, dur: t.dur, size: t.size, price: t.price },
    ...(t.alt || []),
  ];

  return (
    <div className="screen">
      <div className="pd-scroll" style={{ flex: 1, paddingBottom: 40 }}>
        <div style={{ position: 'relative' }}>
          <ImageSlot label="The cellar" style={{ height: 200 }} />
          <button
            onClick={() => navigate(-1)}
            aria-label="Back"
            style={{ position: 'absolute', top: 20, left: 16, width: 38, height: 38, borderRadius: '50%', background: 'rgba(243,242,242,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-sm)', border: 'none' }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m14 6-6 6 6 6" /></svg>
          </button>
        </div>
        <div style={{ padding: '18px 22px 0' }}>
          <div style={{ fontSize: 9.5, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>{t.region} · Family cellar</div>
          <h2 style={{ fontWeight: 400, fontSize: 30, margin: '8px 0 0' }}>{t.winery}</h2>
          <div style={{ fontSize: 12.5, marginTop: 6, color: 'color-mix(in srgb,var(--color-text) 58%,transparent)', fontVariantNumeric: 'tabular-nums' }}>{t.wineryMeta}</div>
          <p style={{ margin: '14px 0 0', fontSize: 13.5, lineHeight: 1.68, textAlign: 'justify' }}>{t.wineryStory}</p>
          <hr className="hr" />
          <h6 style={{ margin: '0 0 12px' }}>Tastings here</h6>
          {tastingsHere.map((w) => (
            <div key={w.title} onClick={() => navigate(`/tasting/${t.id}`)} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start', padding: '12px 0', borderBottom: '1px solid var(--color-divider)', cursor: 'pointer' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15.5, lineHeight: 1.25 }}>{w.title}</div>
                <div style={{ fontSize: 11.5, marginTop: 4, color: 'color-mix(in srgb,var(--color-text) 52%,transparent)', fontVariantNumeric: 'tabular-nums' }}>{w.dur} · {w.size}</div>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{eur(w.price)}</div>
            </div>
          ))}
          <h6 style={{ margin: '22px 0 10px' }}>Guests wrote</h6>
          {t.reviewList.map((r) => (
            <div key={r.who} style={{ padding: '12px 0', borderTop: '1px solid var(--color-divider)' }}>
              <div style={{ fontSize: 11, color: 'var(--color-accent-700)', fontVariantNumeric: 'tabular-nums' }}>★ {r.stars} · {r.who}</div>
              <p style={{ margin: '6px 0 0', fontSize: 13, lineHeight: 1.6, fontStyle: 'italic', color: 'color-mix(in srgb,var(--color-text) 80%,transparent)' }}>{r.text}</p>
            </div>
          ))}
          <button className="btn btn-primary btn-block" style={{ minHeight: 44, marginTop: 18 }} onClick={() => navigate(`/tasting/${t.id}`)}>Back to the tasting</button>
        </div>
      </div>
    </div>
  );
}
