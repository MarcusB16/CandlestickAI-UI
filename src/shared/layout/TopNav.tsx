import { NavLink } from 'react-router-dom'
import { useLearningMode } from '../learning/useLearningMode'
import { Pill } from '../ui/Pill'
import { Logo } from './Logo'

const navItems = [
  { path: '/', label: 'Analyze' },
  { path: '/track-record', label: 'Track Record' },
  { path: '/replay', label: 'Replay' },
  { path: '/settings', label: 'Settings' },
]

export function TopNav() {
  const { isLearningMode, setLearningMode } = useLearningMode()
  return (
    <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border bg-panel px-[18px] py-2 md:gap-7 md:py-0">
      <Logo />
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end
          className={({ isActive }) =>
            `whitespace-nowrap border-b-2 py-3 no-underline ${isActive ? 'border-accent text-text' : 'border-transparent text-muted hover:text-text'}`
          }
        >
          {item.label}
        </NavLink>
      ))}
      <div className="ml-auto">
        <Pill label={isLearningMode ? 'Learning mode: On' : 'Learning mode: Off'} isOn={isLearningMode} onClick={() => setLearningMode(!isLearningMode)} />
      </div>
    </nav>
  )
}
