import { useState } from 'react'
import { Archive, ArrowRight, FileText, Plus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/common/PageHeading'
import NoteDialog from '../components/common/NoteDialog'
import NoteGrid from '../components/common/NoteGrid'
import { useNotes } from '../hooks/useNotes'

function DashboardPage() {
 const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false)
 const { notes, createNote } = useNotes()
 const active = notes.filter(note => !note.archived)
 const favorites = active.filter(note => note.favorite)
 const archived = notes.filter(note => note.archived)

 return <div className="page">
  <PageHeading eyebrow="YOUR PERSONAL WORKSPACE" title="Good afternoon" description="A clear space for everything on your mind." action={<button className="primary-button" type="button" onClick={() => setIsNoteDialogOpen(true)}><Plus size={17}/> New note</button>} />
  <section className="stats-grid" aria-label="Notes overview">
   <div className="stat-card"><span className="stat-card__icon stat-card__icon--purple"><FileText size={19}/></span><div><strong>{active.length}</strong><span>Active notes</span></div></div>
   <div className="stat-card"><span className="stat-card__icon stat-card__icon--amber"><Star size={19}/></span><div><strong>{favorites.length}</strong><span>Favorites</span></div></div>
   <div className="stat-card"><span className="stat-card__icon stat-card__icon--blue"><Archive size={19}/></span><div><strong>{archived.length}</strong><span>Archived</span></div></div>
  </section>
  <section className="section-block"><div className="section-heading"><div><h2>Recently updated</h2><p>Your latest thoughts, all in one place.</p></div><Link to="/notes" className="text-link">View all <ArrowRight size={15}/></Link></div><NoteGrid notes={active.slice(0,4)} /></section>
  {isNoteDialogOpen && <NoteDialog onClose={() => setIsNoteDialogOpen(false)} onSave={createNote} />}
 </div>
}
export default DashboardPage
