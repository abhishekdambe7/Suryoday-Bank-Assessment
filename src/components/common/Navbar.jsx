import { GraduationCap, Menu, Moon, Sun } from 'lucide-react';

function Navbar({ onMenuClick, theme, onThemeToggle }) {
  return (
    <header className="z-30 flex h-16 shrink-0 items-center gap-2 bg-blue-900 px-3 text-white dark:bg-blue-950 sm:gap-3 sm:px-5">
      <button
        type="button"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20 min-[801px]:hidden"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>
      <div className="flex items-center gap-2 text-sm font-semibold sm:gap-2.5 sm:text-lg">
        <GraduationCap size={22} />
        <span>Course Eligibility Portal</span>
      </div>
      <button
        type="button"
        className="ml-auto inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-2.5 text-sm font-semibold text-white transition hover:bg-white/20 sm:px-3"
        onClick={onThemeToggle}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        aria-pressed={theme === 'dark'}
      >
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        <span className="hidden sm:inline">{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
      </button>
    </header>
  );
}

export default Navbar;
