import './Header.css'

function Header() {
  return (
    <header className="app-header">
      <label className="app-header__search">
        <span className="app-header__search-icon" aria-hidden="true">⌕</span>
        <input
          type="search"
          placeholder="Search your notes..."
          aria-label="Search your notes"
        />
        <kbd className="app-header__shortcut" aria-hidden="true">⌘ K</kbd>
      </label>

      <div className="app-header__actions">
        <span className="app-header__notification" aria-label="Notifications">
          <span aria-hidden="true">♧</span>
          <span className="app-header__notification-dot" />
        </span>
        <div className="app-header__divider" />
        <div className="app-header__user">
          <div className="app-header__avatar" aria-hidden="true">SA</div>
          <div className="app-header__user-copy">
            <strong>Abdullah</strong>
            <span>Personal workspace</span>
          </div>
          <span className="app-header__chevron" aria-hidden="true">⌄</span>
        </div>
      </div>
    </header>
  )
}

export default Header
