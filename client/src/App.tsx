import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import NotesPage from './pages/NotesPage'
import FavoritesPage from './pages/FavoritesPage'
import ArchivedPage from './pages/ArchivedPage'
import SettingsPage from './pages/SettingsPage'
import './App.css'
function App() {
 return <Routes><Route element={<AppLayout/>}><Route path="/" element={<DashboardPage/>}/><Route path="/notes" element={<NotesPage/>}/><Route path="/favorites" element={<FavoritesPage/>}/><Route path="/archived" element={<ArchivedPage/>}/><Route path="/settings" element={<SettingsPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Route></Routes>
}
export default App
