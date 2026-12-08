import { Archive } from 'lucide-react'
import PageHeading from '../components/common/PageHeading'
import NoteGrid from '../components/common/NoteGrid'
import { useNotes } from '../hooks/useNotes'

function ArchivedPage() {
 const { notes: allNotes } = useNotes()
 const notes = allNotes.filter(note => note.archived)
 return <div className="page"><PageHeading eyebrow="OUT OF THE WAY" title="Archived" description="A quiet home for notes you don't need every day." action={<span className="page-heading__count"><Archive size={15}/> {notes.length} archived</span>}/><NoteGrid notes={notes} emptyMessage="Your archive is empty."/></div>
}
export default ArchivedPage
