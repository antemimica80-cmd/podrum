import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../state/AppState.jsx';

export default function Ticket() {
  const { ref } = useParams();
  const navigate = useNavigate();
  const { bookings } = useApp();
  const latest = bookings.find((b) => b.ref === ref) || bookings[0];

  if (!latest) {
    return (
      <div className="screen pd-scroll" style={{ padding: '76px 22px 40px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22 }}>No ticket to show</div>
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/')}>Back to Podrum</button>
      </div>
    );
  }

  return (
    <div className="screen pd-scroll" style={{ padding: '48px 22px 40px', animation: 'pd-in .5s ease both' }}>
      <div style={{ textAlign: 'center' }}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.2" style={{ margin: '0 auto' }}>
          <circle cx="12" cy="12" r="10" /><path d="m7.5 12.4 3 3 6-6.4" />
        </svg>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 28, marginTop: 14, lineHeight: 1.15 }}>Your seats are held</div>
        <div style={{ fontSize: 13, marginTop: 8, lineHeight: 1.6, color: 'color-mix(in srgb,var(--color-text) 60%,transparent)' }}>{latest.hostLine}</div>
      </div>
      <div className="card elev-sm" style={{ marginTop: 24 }}>
        <div className="card-kicker">{latest.ref}</div>
        <div className="card-title" style={{ fontSize: 19 }}>{latest.title}</div>
        <div style={{ fontSize: 12, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{latest.winery} · {latest.place}</div>
        <hr className="hr" style={{ margin: '6px 0 0' }} />
        <table className="table" style={{ fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>
          <tbody>
            {latest.rows.map((r) => (
              <tr key={r.k}><td style={{ paddingLeft: 0, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{r.k}</td><td style={{ paddingRight: 0, textAlign: 'right' }}>{r.v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        <button className="btn btn-secondary" style={{ flex: 1 }}>Add to calendar</button>
        <button className="btn btn-secondary" style={{ flex: 1 }}>Directions</button>
      </div>
      <button className="btn btn-primary btn-block" style={{ minHeight: 44 }} onClick={() => navigate('/trips')}>See my tastings</button>
      <button className="btn btn-ghost btn-block" onClick={() => navigate('/')}>Keep browsing</button>
    </div>
  );
}
