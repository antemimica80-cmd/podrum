import { useNavigate } from 'react-router-dom';
import { useMemo } from 'react';
import ImageSlot from '../components/ImageSlot.jsx';
import { REGIONS, NEARBY_IDS, FEATURED_ID, eur, findTasting } from '../data/tastings.js';
import { useBookingDraft } from '../state/BookingDraft.jsx';

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: 'var(--color-accent)' }}>
      <circle cx="11" cy="11" r="7" /><path d="m20 20-4.3-4.3" />
    </svg>
  );
}

export default function Discover() {
  const navigate = useNavigate();
  const { openTasting } = useBookingDraft();

  const nearby = useMemo(() => NEARBY_IDS.map(findTasting), []);
  const featured = useMemo(() => findTasting(FEATURED_ID), []);

  function openId(id) {
    openTasting(id);
    navigate(`/tasting/${id}`);
  }

  return (
    <div className="screen">
      <div style={{ padding: '24px 22px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 9.5, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>Hrvatska · Wine</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 30, lineHeight: 1.05, marginTop: 3 }}>Podrum</div>
          </div>
          <div style={{ fontSize: 11, textAlign: 'right', lineHeight: 1.45, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)' }}>
            Thursday, 13 Aug<br />Near Split · 29°C
          </div>
        </div>
        <div
          onClick={() => navigate('/search')}
          className="search-bar"
          style={{ display: 'flex', alignItems: 'center', gap: 9, border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-md)', padding: '9px 11px', cursor: 'pointer', marginTop: 14 }}
        >
          <SearchIcon />
          <span style={{ fontSize: 13.5, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>Region, winery or grape</span>
        </div>
      </div>

      <div className="pd-scroll" style={{ flex: 1 }}>
      <div style={{ padding: '4px 22px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 2 }}>
          <div style={{ fontSize: 9.5, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>Open today, near you</div>
          <div style={{ flex: 1, height: 1, background: 'var(--color-divider)' }} />
          <div onClick={() => navigate('/map')} style={{ fontSize: 11, color: 'var(--color-accent)', cursor: 'pointer' }}>Map</div>
        </div>
        {nearby.map((t) => (
          <div
            key={t.id}
            onClick={() => openId(t.id)}
            style={{ display: 'flex', gap: 12, padding: '14px 0', borderBottom: '1px solid var(--color-divider)', cursor: 'pointer', alignItems: 'flex-start' }}
          >
            <ImageSlot style={{ width: 78, height: 78, flex: 'none', borderWidth: 4 }} radius="var(--radius-sm)" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'baseline' }}>
                <span style={{ fontSize: 9.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'color-mix(in srgb,var(--color-text) 45%,transparent)', fontVariantNumeric: 'tabular-nums' }}>{t.dist}</span>
                <span style={{ fontSize: 9.5, letterSpacing: '.14em', textTransform: 'uppercase', color: 'color-mix(in srgb,var(--color-text) 45%,transparent)' }}>· {t.place}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 15.5, lineHeight: 1.25, marginTop: 4 }}>{t.title}</div>
              <div style={{ fontSize: 11.5, marginTop: 3, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{t.winery}</div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 8 }}>
                <span className="tag tag-accent" style={{ fontVariantNumeric: 'tabular-nums' }}>{t.slots[0].time}</span>
                <span style={{ fontSize: 11, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)', fontVariantNumeric: 'tabular-nums' }}>
                  {t.slots[0].left.replace(' seats', '').replace(' seat', '')} left
                </span>
              </div>
            </div>
            <div style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 16 }}>{eur(t.price)}</div>
              <div style={{ fontSize: 10, color: 'color-mix(in srgb,var(--color-text) 45%,transparent)' }}>per guest</div>
              <div style={{ fontSize: 11, marginTop: 8, color: 'var(--color-accent-700)' }}>★ {t.rating}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '20px 22px 10px', display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <div style={{ fontSize: 9.5, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>Wine regions</div>
        <div style={{ flex: 1, height: 1, background: 'var(--color-divider)' }} />
      </div>
      <div className="pd-row" style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 22px 4px' }}>
        {REGIONS.map((r) => (
          <div key={r.name} onClick={() => navigate(`/search?region=${encodeURIComponent(r.name)}`)} style={{ flex: 'none', width: 128, cursor: 'pointer' }}>
            <ImageSlot label={r.name} style={{ height: 92 }} radius="var(--radius-md)" />
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 14.5, marginTop: 8 }}>{r.name}</div>
            <div style={{ fontSize: 11, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)', fontVariantNumeric: 'tabular-nums' }}>{r.count} · {r.grape}</div>
          </div>
        ))}
      </div>

      <hr className="hr" style={{ margin: 22 }} />

      <div style={{ padding: '0 22px 96px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
          <div style={{ fontSize: 9.5, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>Worth the drive</div>
          <div style={{ flex: 1, height: 1, background: 'var(--color-divider)' }} />
        </div>
        <div onClick={() => openId(featured.id)} style={{ cursor: 'pointer' }}>
          <ImageSlot label="Vineyard photograph" style={{ height: 178 }} radius="var(--radius-md)" />
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 24, lineHeight: 1.15, marginTop: 12 }}>{featured.title}</div>
          <div style={{ fontSize: 12, marginTop: 5, color: 'color-mix(in srgb,var(--color-text) 58%,transparent)' }}>{featured.winery} · {featured.place} · {featured.dist}</div>
          <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.62, textAlign: 'justify', color: 'color-mix(in srgb,var(--color-text) 78%,transparent)' }}>{featured.blurb}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 11 }}>
            <span className="tag tag-outline" style={{ fontVariantNumeric: 'tabular-nums' }}>{eur(featured.price)}</span>
            <span style={{ fontSize: 11, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)', fontVariantNumeric: 'tabular-nums' }}>{featured.dur} · {featured.size}</span>
          </div>
        </div>
        <div
          onClick={() => navigate('/host')}
          style={{ marginTop: 28, textAlign: 'center', fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'color-mix(in srgb,var(--color-text) 42%,transparent)', cursor: 'pointer' }}
        >
          Have a winery? Open the host dashboard →
        </div>
      </div>
      </div>
    </div>
  );
}
