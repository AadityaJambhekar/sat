import { NavLink, Outlet } from 'react-router-dom'
import { useTools } from '../hooks/useTools'
import { useTheme } from '../hooks/useTheme'
import DesmosCalculator from './DesmosCalculator'
import Scratchpad from './Scratchpad'
import { CalculatorIcon, ChartIcon, HomeIcon, MoonIcon, PencilIcon, RulerIcon, SunIcon, TargetIcon } from './Icons'

const navItems = [
  { to: '/', label: 'Dashboard', Icon: HomeIcon, end: true },
  { to: '/practice', label: 'Practice', Icon: TargetIcon, end: false },
  { to: '/formulas', label: 'Formula Sheet', Icon: RulerIcon, end: false },
  { to: '/stats', label: 'Progress', Icon: ChartIcon, end: false },
]

export default function Layout() {
  const { calcOpen, scratchpadOpen, toggleCalc, toggleScratchpad } = useTools()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg)' }}>
      <aside
        className="hidden w-56 shrink-0 flex-col border-r px-3 py-5 sm:flex"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <div className="mb-6 flex items-center gap-2 px-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
            style={{ background: 'var(--brand)' }}
          >
            P
          </div>
          <span className="text-lg font-bold" style={{ color: 'var(--text)' }}>
            Prepwise
          </span>
        </div>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? '' : 'hover:bg-black/5 dark:hover:bg-white/5'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'var(--brand-soft)' : 'transparent',
                color: isActive ? 'var(--brand)' : 'var(--text)',
              })}
            >
              <item.Icon />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 flex flex-col gap-1.5 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
          <span className="px-2 text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            Tools
          </span>
          <button
            onClick={toggleCalc}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
            style={{ color: calcOpen ? 'var(--brand)' : 'var(--text)' }}
          >
            <CalculatorIcon /> Calculator
          </button>
          <button
            onClick={toggleScratchpad}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
            style={{ color: scratchpadOpen ? 'var(--brand)' : 'var(--text)' }}
          >
            <PencilIcon /> Scratchpad
          </button>
        </div>

        <button
          onClick={toggleTheme}
          className="mt-auto flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
          style={{ color: 'var(--text)' }}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </aside>

      {/* mobile top bar */}
      <div
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b px-3 py-2 sm:hidden"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <span className="text-base font-bold" style={{ color: 'var(--text)' }}>
          Prepwise
        </span>
        <div className="flex items-center gap-1" style={{ color: 'var(--text)' }}>
          <button onClick={toggleCalc} className="rounded-md p-2" aria-label="Calculator">
            <CalculatorIcon />
          </button>
          <button onClick={toggleScratchpad} className="rounded-md p-2" aria-label="Scratchpad">
            <PencilIcon />
          </button>
          <button onClick={toggleTheme} className="rounded-md p-2" aria-label="Toggle theme">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>

      <main className="min-w-0 flex-1 pt-12 sm:pt-0">
        <Outlet />
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t py-1.5 sm:hidden"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className="flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium"
            style={({ isActive }) => ({ color: isActive ? 'var(--brand)' : 'var(--text-muted)' })}
          >
            <item.Icon />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <DesmosCalculator />
      <Scratchpad />
    </div>
  )
}
