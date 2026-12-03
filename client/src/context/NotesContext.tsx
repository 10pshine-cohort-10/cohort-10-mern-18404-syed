import { useEffect, useState, type ReactNode } from 'react'
import { mockNotes } from '../data/mockNotes'
import type { Note } from '../types/note'
import { NotesContext } from './notes-context'

const STORAGE_KEY = 'cohort-10-notes'
const noteColors: Note['color'][] = ['lavender', 'peach', 'mint', 'blue']

function parseStoredNotes(value: string | null): Note[] {
  if (value === null) return mockNotes

  try {
    const parsed: unknown = JSON.parse(value)
    return Array.isArray(parsed) ? parsed as Note[] : mockNotes
  } catch {
    return mockNotes
  }
}

function readStoredNotes(): Note[] {
  try {
    return parseStoredNotes(localStorage.getItem(STORAGE_KEY))
  } catch {
    return mockNotes
  }
}

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(readStoredNotes)
  const [persistenceError, setPersistenceError] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
      setPersistenceError(null)
    } catch {
      setPersistenceError(
        'Your notes are available in this tab, but could not be saved to this browser. Changes may be lost when you reload.',
      )
    }
  }, [notes])

  useEffect(() => {
    function handleStorageChange(event: StorageEvent) {
      if (event.storageArea !== localStorage) return
      if (event.key !== STORAGE_KEY && event.key !== null) return

      setNotes(parseStoredNotes(event.key === null ? null : event.newValue))
    }

    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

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
    <NotesContext.Provider
      value={{ notes, createNote, updateNote, deleteNote, persistenceError }}
    >
      {children}
    </NotesContext.Provider>
  )
}
