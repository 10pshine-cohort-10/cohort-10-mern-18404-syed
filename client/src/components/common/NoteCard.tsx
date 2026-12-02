import { Archive, Star } from 'lucide-react'
import type { Note } from '../../types/note'
function NoteCard({ note }: { note: Note }) {
 return <article className={'note-card note-card--' + note.color}>
  <div className="note-card__topline"><span className="note-card__category">{note.category}</span><div className="note-card__icons">{note.favorite && <Star size={15} fill="currentColor" aria-label="Favorite" />}{note.archived && <Archive size={15} aria-label="Archived" />}</div></div>
  <h3>{note.title}</h3><p>{note.content}</p><div className="note-card__footer"><span>Updated {note.updatedAt}</span><span aria-hidden="true">···</span></div>
 </article>
}
export default NoteCard
