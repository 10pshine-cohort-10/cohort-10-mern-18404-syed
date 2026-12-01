import type { ReactNode } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import './AppLayout.css'

type AppLayoutProps = {
  children: ReactNode
}

function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <Header />
        <div className="app-content">{children}</div>
      </main>
    </div>
  )
}

export default AppLayout
