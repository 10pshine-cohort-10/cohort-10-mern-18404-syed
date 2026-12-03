import { Star } from 'lucide-react'
import PageHeading from '../components/common/PageHeading'
import NoteGrid from '../components/common/NoteGrid'
import { useNotes } from '../hooks/useNotes'

function FavoritesPage() {
 const { notes: allNotes } = useNotes()
 const notes = allNotes.filter(note => note.favorite && !note.archived)
 return <div className="page"><PageHeading eyebrow="QUICK ACCESS" title="Favorites" description="The notes you want to keep close." action={<span className="page-heading__count"><Star size={15}/> {notes.length} saved</span>}/><NoteGrid notes={notes} emptyMessage="You haven't favorited any notes yet."/></div>
}
export default FavoritesPage
