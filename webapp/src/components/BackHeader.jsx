import { useNavigate } from 'react-router-dom';

function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="m14 6-6 6 6 6" />
    </svg>
  );
}

export default function BackHeader({ title, subtitle, onBack, right, transparent = false }) {
  const navigate = useNavigate();
  return (
    <div className={`screen-header${transparent ? ' screen-header-transparent' : ''}`}>
      <button className="btn btn-icon btn-secondary" onClick={() => (onBack ? onBack() : navigate(-1))} aria-label="Back">
        <ChevronLeft />
      </button>
      <div className="screen-header-titles">
        <div className="screen-header-title">{title}</div>
        {subtitle ? <div className="screen-header-subtitle">{subtitle}</div> : null}
      </div>
      {right}
    </div>
  );
}
