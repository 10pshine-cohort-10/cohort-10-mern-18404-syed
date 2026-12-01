import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'

type NoteDialogProps = {
  onClose: () => void
  onSave: (note: { title: string; content: string; category: string }) => void
}

function NoteDialog({ onClose, onSave }: NoteDialogProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('Personal')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()

    if (!trimmedTitle || !trimmedContent) return

    onSave({ title: trimmedTitle, content: trimmedContent, category })
    onClose()
  }

  return (
    <div className="note-dialog-backdrop">
      <section
        className="note-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-dialog-title"
      >
        <div className="note-dialog__heading">
          <div>
            <span className="page-heading__eyebrow">YOUR WORKSPACE</span>
            <h2 id="note-dialog-title">Create a note</h2>
            <p>Capture a thought before it slips away.</p>
          </div>
          <button className="note-dialog__close" type="button" onClick={onClose} aria-label="Close note form">
            <X size={19} />
          </button>
        </div>

        <form className="note-dialog__form" onSubmit={handleSubmit}>
          <label className="note-dialog__field">
            <span>Title</span>
            <input
              autoFocus
              maxLength={100}
              value={title}
              onChange={event => setTitle(event.target.value)}
              placeholder="Give your note a title"
              required
            />
          </label>

          <label className="note-dialog__field">
            <span>Content</span>
            <textarea
              rows={7}
              value={content}
              onChange={event => setContent(event.target.value)}
              placeholder="Start writing..."
              required
            />
          </label>

          <label className="note-dialog__field">
            <span>Category</span>
            <select value={category} onChange={event => setCategory(event.target.value)}>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Ideas">Ideas</option>
            </select>
          </label>

          <div className="note-dialog__actions">
            <button className="note-dialog__cancel" type="button" onClick={onClose}>Cancel</button>
            <button className="primary-button" type="submit">Create note</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default NoteDialog
