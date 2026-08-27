import { useLocation, useNavigate } from 'react-router-dom';

const TABS = [
  {
    key: 'discover', to: '/', label: 'Nearby',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5.2-5.2 2 2-5.2Z" />
      </svg>
    ),
  },
  {
    key: 'map', to: '/map', label: 'Map',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2Z" />
        <path d="M9 4v14M15 6v14" />
      </svg>
    ),
  },
  {
    key: 'search', to: '/search', label: 'Search',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4.3-4.3" />
      </svg>
    ),
  },
  {
    key: 'trips', to: '/trips', label: 'Tastings',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9.5a2 2 0 0 0 0 5V18h18v-3.5a2 2 0 0 1 0-5V6H3Z" />
        <path d="M12 7v10" strokeDasharray="2 2.4" />
      </svg>
    ),
  },
];

export default function TabBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const active = pathname === '/' ? 'discover' : pathname.startsWith('/map') ? 'map'
    : pathname.startsWith('/search') ? 'search' : pathname.startsWith('/trips') ? 'trips' : null;

  return (
    <div className="tab-bar">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          className="tab-bar-item"
          data-active={active === tab.key}
          onClick={() => navigate(tab.to)}
        >
          {tab.icon}
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
