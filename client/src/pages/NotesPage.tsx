import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeading from '../components/common/PageHeading'
import NoteGrid from '../components/common/NoteGrid'
import { mockNotes } from '../data/mockNotes'
function NotesPage() {
 const [query,setQuery] = useState('')
 const [category,setCategory] = useState('All')
 const notes = useMemo(() => mockNotes.filter(note => !note.archived && (note.title + ' ' + note.content).toLowerCase().includes(query.toLowerCase()) && (category === 'All' || note.category === category)),[query,category])
 return <div className="page">
  <PageHeading eyebrow="YOUR COLLECTION" title="All notes" description="Everything you've captured, organized in one place." action={<button className="primary-button" type="button">+ New note</button>} />
  <div className="list-toolbar"><label className="list-search"><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a note..." aria-label="Find a note"/></label><div className="filter-tabs" aria-label="Filter by category">{['All','Work','Personal','Ideas'].map(item => <button key={item} type="button" aria-pressed={category === item} className={category === item ? 'filter-tab filter-tab--active' : 'filter-tab'} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
  <div className="results-caption">{notes.length} {notes.length === 1 ? 'note' : 'notes'}</div><NoteGrid notes={notes} emptyMessage="No notes match your search. Try another keyword or category."/>
 </div>
}
export default NotesPage
