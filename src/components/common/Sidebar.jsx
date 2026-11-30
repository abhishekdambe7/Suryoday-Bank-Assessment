import { ClipboardList, History, LayoutDashboard } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Registration', icon: ClipboardList, end: true },
  { to: '/result', label: 'Eligibility Result', icon: LayoutDashboard, end: false },
  { to: '/history', label: 'Submission History', icon: History, end: false },
];

function Sidebar({ open }) {
  return (
    <aside
      className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed bottom-12 left-0 top-16 z-30 w-[250px] shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-4 shadow-xl transition-transform scrollbar-thin scrollbar-thumb-slate-400 scrollbar-track-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:scrollbar-thumb-slate-600 dark:scrollbar-track-slate-800 min-[801px]:static min-[801px]:z-auto min-[801px]:translate-x-0 min-[801px]:shadow-none`}
    >
      <p className="mb-3 px-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Menu
      </p>
      <nav className="flex flex-col gap-1.5">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition ${
                  isActive
                    ? 'bg-blue-100 font-semibold text-blue-900 dark:bg-indigo-950 dark:text-indigo-200'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-blue-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-200'
                }`
              }
            >
              <Icon size={18} />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
