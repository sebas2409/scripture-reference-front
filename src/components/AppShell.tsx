import { Link } from '@tanstack/react-router'
import { BookOpenText, LibraryBig } from 'lucide-react'
import type { ReactNode } from 'react'

interface AppShellProps {
  children: ReactNode
  context?: string
  workspace?: boolean
}

export function AppShell({
  children,
  context = 'Library',
  workspace = false,
}: AppShellProps) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="app-header">
        <div className="app-header__inner">
          <Link to="/" className="app-header__brand">
            <span className="app-header__mark" aria-hidden="true">
              <BookOpenText size={19} strokeWidth={1.75} />
            </span>
            <span className="app-header__name">Scripture Study</span>
            <span className="app-header__badge">AI</span>
          </Link>

          <span className="app-header__divider" aria-hidden="true" />
          <span className="app-header__context">{context}</span>

          <nav className="app-header__nav" aria-label="Primary navigation">
            <Link to="/" className="app-header__nav-link">
              <LibraryBig size={16} strokeWidth={1.75} aria-hidden="true" />
              Library
            </Link>
          </nav>
        </div>
      </header>

      <div
        className={
          workspace
            ? 'app-shell__body app-shell__body--workspace'
            : 'app-shell__body'
        }
      >
        {children}
      </div>
    </div>
  )
}
