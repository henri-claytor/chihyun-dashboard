import { NavLink, useLocation } from 'react-router-dom';

interface TabItem {
  path: string;
  label: string;
  icon: string;
  matchPrefix?: string; // for prefix-based active matching
}

const TABS: TabItem[] = [
  { path: '/',          label: '大盤',  icon: '🌡️', matchPrefix: '/' },
  { path: '/stocks',   label: '股票',  icon: '📈', matchPrefix: '/stocks' },
  { path: '/etf',      label: 'ETF',   icon: '🧺', matchPrefix: '/etf' },
  { path: '/watchlist',label: '追蹤',  icon: '👁️', matchPrefix: '/watchlist' },
  { path: '/settings', label: '設定',  icon: '⚙️', matchPrefix: '/settings' },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  function isActive(tab: TabItem): boolean {
    if (tab.path === '/') return pathname === '/';
    return pathname.startsWith(tab.matchPrefix ?? tab.path);
  }

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex border-t"
      style={{ backgroundColor: '#161616', borderColor: '#2a2a2a', height: '60px' }}
    >
      {TABS.map((tab) => {
        const active = isActive(tab);
        return (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={`flex flex-1 flex-col items-center justify-center gap-0.5 text-xs transition-colors ${
              active
                ? 'border-b-[3px] border-blue-400 text-blue-400'
                : 'border-b-[3px] border-transparent text-gray-500'
            }`}
          >
            <span className="text-lg leading-none">{tab.icon}</span>
            <span className="leading-none">{tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
