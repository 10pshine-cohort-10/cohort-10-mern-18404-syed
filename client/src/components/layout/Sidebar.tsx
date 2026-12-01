import { useState } from 'react'
import './Sidebar.css'

const navigationItems = [
  { label: 'Dashboard', href: '#dashboard', icon: '⌂' },
  { label: 'All Notes', href: '#notes', icon: '▤' },
  { label: 'Favorites', href: '#favorites', icon: '☆' },
  { label: 'Archived', href: '#archived', icon: '▣' },
]

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeSidebar = () => setIsOpen(false)

  return (
    <>
      <button
        className="mobile-menu-button"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <span />
        <span />
        <span />
      </button>

      {isOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <div className="sidebar__brand-mark" aria-hidden="true">N</div>
          <span>Notes</span>
          <button
            className="sidebar__close-button"
            type="button"
            aria-label="Close navigation menu"
            onClick={closeSidebar}
          >
            ×
          </button>
        </div>

        <div className="sidebar__section-label">WORKSPACE</div>
        <nav className="sidebar__navigation" aria-label="Main navigation">
          {navigationItems.map((item, index) => (
            <a
              className={`sidebar__link ${index === 0 ? 'sidebar__link--active' : ''}`}
              href={item.href}
              key={item.label}
              onClick={closeSidebar}
            >
              <span className="sidebar__link-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar__bottom">
          <a className="sidebar__link" href="#settings" onClick={closeSidebar}>
            <span className="sidebar__link-icon" aria-hidden="true">⚙</span>
            <span>Settings</span>
          </a>
          <div className="sidebar__profile">
            <div className="sidebar__avatar" aria-hidden="true">SA</div>
            <div className="sidebar__profile-copy">
              <strong>My Workspace</strong>
              <span>Personal account</span>
            </div>
            <span className="sidebar__profile-menu" aria-hidden="true">···</span>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
