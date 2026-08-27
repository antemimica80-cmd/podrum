import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ImageSlot from '../components/ImageSlot.jsx';
import { TASTINGS, REGIONS, FILTERS, eur, applyFilters } from '../data/tastings.js';
import { useBookingDraft } from '../state/BookingDraft.jsx';

export default function Results() {
  const navigate = useNavigate();
  const { openTasting } = useBookingDraft();
  const [params] = useSearchParams();
  const [region, setRegion] = useState(params.get('region') || 'All');
  const [filter, setFilter] = useState(null);

  const list = useMemo(() => applyFilters(TASTINGS, region, filter), [region, filter]);

  function openId(id) {
    openTasting(id);
    navigate(`/tasting/${id}`);
  }

  return (
    <div className="screen">
      <div style={{ padding: '20px 22px 12px', borderBottom: '1px solid var(--color-divider)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)} aria-label="Back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m14 6-6 6 6 6" /></svg>
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 21, lineHeight: 1.1 }}>{region === 'All' ? 'All tastings' : region}</div>
            <div style={{ fontSize: 11, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)', fontVariantNumeric: 'tabular-nums' }}>
              {list.length} tastings · {filter || 'no filter'}
            </div>
          </div>
          <button className="btn btn-secondary" style={{ fontSize: 12 }} onClick={() => navigate('/map')}>Map</button>
        </div>
        <div className="pd-row" style={{ display: 'flex', gap: 7, overflowX: 'auto', marginTop: 13, paddingBottom: 2 }}>
          {['All', ...REGIONS.map((r) => r.name)].map((n) => (
            <div key={n} onClick={() => setRegion(n)} className={`tag ${region === n ? 'tag-outline' : 'tag-neutral'}`} style={{ flex: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>{n}</div>
          ))}
        </div>
        <div className="pd-row" style={{ display: 'flex', gap: 7, overflowX: 'auto', marginTop: 7, paddingBottom: 2 }}>
          {FILTERS.map((n) => (
            <div key={n} onClick={() => setFilter((f) => (f === n ? null : n))} className={`tag ${filter === n ? 'tag-outline' : 'tag-neutral'}`} style={{ flex: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>{n}</div>
          ))}
        </div>
      </div>
      <div className="pd-scroll" style={{ flex: 1, padding: '4px 22px 96px' }}>
        {list.map((t) => (
          <div key={t.id} onClick={() => openId(t.id)} style={{ display: 'flex', gap: 12, padding: '14px 0', borderBottom: '1px solid var(--color-divider)', cursor: 'pointer', alignItems: 'flex-start' }}>
            <ImageSlot style={{ width: 86, height: 86, flex: 'none', borderWidth: 4 }} radius="var(--radius-sm)" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 9.5, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--color-accent-700)' }}>{t.region} · {t.dist}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 16, lineHeight: 1.22, marginTop: 3 }}>{t.title}</div>
              <div style={{ fontSize: 11.5, marginTop: 4, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{t.winery} · {t.size}</div>
              <div style={{ display: 'flex', gap: 7, alignItems: 'center', marginTop: 7, fontSize: 11, fontVariantNumeric: 'tabular-nums', color: 'color-mix(in srgb,var(--color-text) 52%,transparent)' }}>
                <span>{t.dur}</span><span>·</span><span>★ {t.rating}</span><span>·</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14.5, color: 'var(--color-text)' }}>{eur(t.price)}</span>
              </div>
            </div>
          </div>
        ))}
        {list.length === 0 ? (
          <div style={{ padding: '48px 0', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 19 }}>Nothing open under those filters</div>
            <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => { setRegion('All'); setFilter(null); }}>Clear filters</button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
