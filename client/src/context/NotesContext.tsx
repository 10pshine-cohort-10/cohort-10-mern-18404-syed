import { useEffect, useState, type ReactNode } from 'react'
import { mockNotes } from '../data/mockNotes'
import type { Note } from '../types/note'
import { NotesContext } from './notes-context'

const STORAGE_KEY = 'cohort-10-notes'
const noteColors: Note['color'][] = ['lavender', 'peach', 'mint', 'blue']

function readStoredNotes(): Note[] {
  try {
    const storedNotes = localStorage.getItem(STORAGE_KEY)
    if (!storedNotes) return mockNotes

    const parsed: unknown = JSON.parse(storedNotes)
    return Array.isArray(parsed) ? parsed as Note[] : mockNotes
  } catch {
    return mockNotes
  }
}

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(readStoredNotes)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  function createNote(input: Pick<Note, 'title' | 'content' | 'category'>) {
    const note: Note = {
      ...input,
      id: crypto.randomUUID(),
      updatedAt: 'Just now',
      color: noteColors[notes.length % noteColors.length],
      favorite: false,
      archived: false,
    }
    setNotes(currentNotes => [note, ...currentNotes])
  }

  function updateNote(
    id: string,
    updates: Partial<Pick<Note, 'title' | 'content' | 'category' | 'favorite' | 'archived'>>,
  ) {
    setNotes(currentNotes => currentNotes.map(note =>
      note.id === id ? { ...note, ...updates, updatedAt: 'Just now' } : note,
    ))
  }

  function deleteNote(id: string) {
    setNotes(currentNotes => currentNotes.filter(note => note.id !== id))
  }

  return (
    <NotesContext.Provider value={{ notes, createNote, updateNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  )
}
