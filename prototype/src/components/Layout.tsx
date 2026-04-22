import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

export default function Layout() {
  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: '#0F0F0F' }}>
      <Outlet />
      <BottomNav />
    </div>
  );
}
