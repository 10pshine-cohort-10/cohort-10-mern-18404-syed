import { createContext } from 'react'
import type { Note } from '../types/note'

type NewNote = Pick<Note, 'title' | 'content' | 'category'>
type NoteUpdates = Partial<Pick<Note, 'title' | 'content' | 'category' | 'favorite' | 'archived'>>

export type NotesContextValue = {
  notes: Note[]
  createNote: (input: NewNote) => void
  updateNote: (id: string, updates: NoteUpdates) => void
  deleteNote: (id: string) => void
  persistenceError: string | null
}

export const NotesContext = createContext<NotesContextValue | null>(null)
