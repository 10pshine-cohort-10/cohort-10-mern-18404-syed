import { Bell, Palette, UserRound } from 'lucide-react'
import PageHeading from '../components/common/PageHeading'
function SettingsPage() {
 return <div className="page"><PageHeading eyebrow="MAKE IT YOURS" title="Settings" description="Manage your workspace preferences."/>
  <div className="settings-list">
   <section className="settings-card"><div className="settings-card__icon"><UserRound size={19}/></div><div className="settings-card__body"><h2>Profile</h2><p>Your personal workspace details.</p><label className="settings-field">Display name<input defaultValue="Abdullah"/></label><label className="settings-field">Email address<input type="email" placeholder="you@example.com"/></label></div></section>
   <section className="settings-card"><div className="settings-card__icon"><Palette size={19}/></div><div className="settings-card__body"><h2>Appearance</h2><p>Choose how your workspace looks.</p><div className="settings-option"><span><strong>Color theme</strong><small>Light theme is currently selected.</small></span><span className="settings-pill">Light</span></div></div></section>
   <section className="settings-card"><div className="settings-card__icon"><Bell size={19}/></div><div className="settings-card__body"><h2>Notifications</h2><p>Notification preferences will be available here.</p><div className="settings-option"><span><strong>Product updates</strong><small>Coming in a future update.</small></span><span className="settings-pill settings-pill--muted">Soon</span></div></div></section>
  </div>
 </div>
}
export default SettingsPage
