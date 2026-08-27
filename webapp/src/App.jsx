import { Routes, Route } from 'react-router-dom';
import AppShell from './layout/AppShell.jsx';
import Discover from './screens/Discover.jsx';
import Results from './screens/Results.jsx';
import MapScreen from './screens/MapScreen.jsx';
import TastingDetail from './screens/TastingDetail.jsx';
import WineryProfile from './screens/WineryProfile.jsx';
import Booking from './screens/Booking.jsx';
import Checkout from './screens/Checkout.jsx';
import Ticket from './screens/Ticket.jsx';
import MyTastings from './screens/MyTastings.jsx';
import Host from './screens/Host.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Discover />} />
        <Route path="/search" element={<Results />} />
        <Route path="/map" element={<MapScreen />} />
        <Route path="/tasting/:id" element={<TastingDetail />} />
        <Route path="/tasting/:id/winery" element={<WineryProfile />} />
        <Route path="/tasting/:id/book" element={<Booking />} />
        <Route path="/tasting/:id/checkout" element={<Checkout />} />
        <Route path="/ticket/:ref" element={<Ticket />} />
        <Route path="/trips" element={<MyTastings />} />
        <Route path="/host" element={<Host />} />
      </Route>
    </Routes>
  );
}
