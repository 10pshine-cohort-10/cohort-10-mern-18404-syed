import type { Note } from '../../types/note'
import NoteCard from './NoteCard'
function NoteGrid({ notes, emptyMessage = 'No notes to show here yet.' }: { notes: Note[]; emptyMessage?: string }) {
 if (!notes.length) return <div className="empty-state">{emptyMessage}</div>
 return <div className="note-grid">{notes.map(note => <NoteCard key={note.id} note={note} />)}</div>
}
export default NoteGrid
