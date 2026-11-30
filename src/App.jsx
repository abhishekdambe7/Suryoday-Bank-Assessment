import { useEffect, useState } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import Footer from './components/common/Footer';
import AppRoutes from './routes/AppRoutes';

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div
      className={`${theme === 'dark' ? 'dark bg-slate-950 text-slate-100 [color-scheme:dark]' : 'bg-[#f4f6fb] text-slate-900'} flex h-[100dvh] min-h-0 flex-col overflow-hidden`}
      data-theme={theme}
    >
      <Navbar
        onMenuClick={() => setMenuOpen((open) => !open)}
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
      />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar open={menuOpen} />
        {menuOpen ? (
          <button
            type="button"
            className="fixed inset-x-0 bottom-12 top-16 z-20 bg-slate-950/40 min-[801px]:hidden"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
        ) : null}
        <main className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain p-[18px] scrollbar-thin scrollbar-thumb-slate-400 scrollbar-track-slate-100 dark:scrollbar-thumb-slate-600 dark:scrollbar-track-slate-800 min-[801px]:p-7">
          <AppRoutes theme={theme} />
        </main>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
