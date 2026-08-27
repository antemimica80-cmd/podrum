import { Outlet, useLocation } from 'react-router-dom';
import TabBar from '../components/TabBar.jsx';

const TAB_ROUTES = ['/', '/map', '/search', '/trips'];

export default function AppShell() {
  const { pathname } = useLocation();
  const showTabs = TAB_ROUTES.includes(pathname);

  return (
    <div className="viewport-backdrop">
      <div className="app-shell">
        <Outlet />
        {showTabs ? <TabBar /> : null}
      </div>
    </div>
  );
}
