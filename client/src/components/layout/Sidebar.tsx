import { useState } from 'react'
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
 const close = () => setIsOpen(false)
 return <>
  <button className="mobile-menu-button" type="button" aria-label="Open navigation menu" aria-expanded={isOpen} onClick={() => setIsOpen(true)}><span/><span/><span/></button>
  {isOpen && <button className="sidebar-backdrop" type="button" aria-label="Close navigation menu" onClick={close}/>}
  <aside className={'sidebar ' + (isOpen ? 'sidebar--open' : '')}>
   <div className="sidebar__brand"><div className="sidebar__brand-mark" aria-hidden="true">N</div><span>Notes</span><button className="sidebar__close-button" type="button" aria-label="Close navigation menu" onClick={close}><X size={18}/></button></div>
   <div className="sidebar__section-label">WORKSPACE</div><nav className="sidebar__navigation" aria-label="Main navigation">
    {items.map(({label,to,icon:Icon,end}) => <NavLink key={to} to={to} end={end} onClick={close} className={({isActive}) => 'sidebar__link ' + (isActive ? 'sidebar__link--active' : '')}><Icon className="sidebar__link-icon" size={18} strokeWidth={1.8}/><span>{label}</span></NavLink>)}
   </nav>
   <div className="sidebar__bottom"><NavLink className={({isActive}) => 'sidebar__link ' + (isActive ? 'sidebar__link--active' : '')} to="/settings" onClick={close}><Settings className="sidebar__link-icon" size={18} strokeWidth={1.8}/><span>Settings</span></NavLink><div className="sidebar__profile"><div className="sidebar__avatar" aria-hidden="true">SA</div><div className="sidebar__profile-copy"><strong>My Workspace</strong><span>Personal account</span></div><span className="sidebar__profile-menu" aria-hidden="true">···</span></div></div>
  </aside>
 </>
}
export default Sidebar
