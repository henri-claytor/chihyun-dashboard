import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import MarketTemperaturePage from './pages/MarketTemperaturePage';
import StockListPage from './pages/StockListPage';
import StockDetailPage from './pages/StockDetailPage';
import EtfListPage from './pages/EtfListPage';
import EtfDetailPage from './pages/EtfDetailPage';
import WatchlistPage from './pages/WatchlistPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<MarketTemperaturePage />} />
          <Route path="/stocks" element={<StockListPage />} />
          <Route path="/stocks/:code" element={<StockDetailPage />} />
          <Route path="/etf" element={<EtfListPage />} />
          <Route path="/etf/:code" element={<EtfDetailPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
