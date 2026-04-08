import { NavLink, Outlet } from 'react-router-dom'

export function RootLayout() {
  return (
    <div className="app-root">
      <header className="app-shell-header">
        <nav className="app-shell-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            Bosh sahifa
          </NavLink>
        </nav>
      </header>
      <main className="app-shell-main">
        <Outlet />
      </main>
    </div>
  )
}
