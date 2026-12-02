import { useCallback, useEffect, useRef, useState } from 'react'
import { Archive, FileText, LayoutDashboard, Settings, Star, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const items = [
 { label:'Dashboard', to:'/', icon:LayoutDashboard, end:true },
 { label:'All Notes', to:'/notes', icon:FileText },
 { label:'Favorites', to:'/favorites', icon:Star },
 { label:'Archived', to:'/archived', icon:Archive },
]

function Sidebar() {
 const [isOpen,setIsOpen] = useState(false)
 const [isMobile,setIsMobile] = useState(false)
 const menuButtonRef = useRef<HTMLButtonElement>(null)
 const closeButtonRef = useRef<HTMLButtonElement>(null)
 const sidebarRef = useRef<HTMLElement>(null)

 useEffect(() => {
  const mediaQuery = window.matchMedia('(max-width: 768px)')
  const updateViewport = () => setIsMobile(mediaQuery.matches)
  updateViewport()
  mediaQuery.addEventListener('change', updateViewport)
  return () => mediaQuery.removeEventListener('change', updateViewport)
 }, [])

 const close = useCallback(() => {
  setIsOpen(false)
  if (isMobile) menuButtonRef.current?.focus()
 }, [isMobile])

 useEffect(() => {
  if (!isOpen || !isMobile) return

  closeButtonRef.current?.focus()

  const handleKeyDown = (event: KeyboardEvent) => {
   if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
   }

   if (event.key !== 'Tab' || !sidebarRef.current) return

   const focusableElements = sidebarRef.current.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
   )
   const firstElement = focusableElements[0]
   const lastElement = focusableElements[focusableElements.length - 1]

   if (!firstElement || !lastElement) {
    event.preventDefault()
    return
   }

   if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault()
    lastElement.focus()
   } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault()
    firstElement.focus()
   }
  }

  document.addEventListener('keydown', handleKeyDown)
  return () => document.removeEventListener('keydown', handleKeyDown)
 }, [isOpen, isMobile, close])

 return <>
  <button ref={menuButtonRef} className="mobile-menu-button" type="button" aria-label="Open navigation menu" aria-expanded={isOpen} aria-controls="main-navigation-drawer" onClick={() => setIsOpen(true)}><span/><span/><span/></button>
  {isOpen && isMobile && <button className="sidebar-backdrop" type="button" aria-label="Close navigation menu" onClick={close}/>}
  <aside
   ref={sidebarRef}
   id="main-navigation-drawer"
   className={'sidebar ' + (isOpen ? 'sidebar--open' : '')}
   role={isOpen && isMobile ? 'dialog' : undefined}
   aria-modal={isOpen && isMobile ? true : undefined}
   aria-label={isOpen && isMobile ? 'Main navigation' : undefined}
   aria-hidden={isMobile && !isOpen}
   inert={isMobile && !isOpen}
  >
   <div className="sidebar__brand"><div className="sidebar__brand-mark" aria-hidden="true">N</div><span>Notes</span><button ref={closeButtonRef} className="sidebar__close-button" type="button" aria-label="Close navigation menu" onClick={close}><X size={18}/></button></div>
   <div className="sidebar__section-label">WORKSPACE</div><nav className="sidebar__navigation" aria-label="Main navigation">
    {items.map(({label,to,icon:Icon,end}) => <NavLink key={to} to={to} end={end} onClick={close} className={({isActive}) => 'sidebar__link ' + (isActive ? 'sidebar__link--active' : '')}><Icon className="sidebar__link-icon" size={18} strokeWidth={1.8}/><span>{label}</span></NavLink>)}
   </nav>
   <div className="sidebar__bottom"><NavLink className={({isActive}) => 'sidebar__link ' + (isActive ? 'sidebar__link--active' : '')} to="/settings" onClick={close}><Settings className="sidebar__link-icon" size={18} strokeWidth={1.8}/><span>Settings</span></NavLink><div className="sidebar__profile"><div className="sidebar__avatar" aria-hidden="true">SA</div><div className="sidebar__profile-copy"><strong>My Workspace</strong><span>Personal account</span></div><span className="sidebar__profile-menu" aria-hidden="true">···</span></div></div>
  </aside>
 </>
}
export default Sidebar
