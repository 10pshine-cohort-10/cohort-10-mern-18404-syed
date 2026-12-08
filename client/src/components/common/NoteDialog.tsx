import { useEffect, useRef, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'

type NoteDialogProps = {
  onClose: () => void
  onSave: (note: { title: string; content: string; category: string }) => void
}

function NoteDialog({ onClose, onSave }: NoteDialogProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('Personal')
  const [validationError, setValidationError] = useState('')

  const dialogRef = useRef<HTMLElement>(null)
  const titleInputRef = useRef<HTMLInputElement>(null)
  const contentInputRef = useRef<HTMLTextAreaElement>(null)
  const onCloseRef = useRef(onClose)
  const previouslyFocusedElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    previouslyFocusedElement.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const getFocusableElements = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(element => element.getClientRects().length > 0)

    // Focus the Title field when the dialog opens.
    titleInputRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements()
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      const focusIsOutside = !dialogRef.current?.contains(document.activeElement)

      if (!firstElement || !lastElement) {
        event.preventDefault()
        return
      }

      if (
        event.shiftKey &&
        (document.activeElement === firstElement || focusIsOutside)
      ) {
        event.preventDefault()
        lastElement.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement || focusIsOutside)
      ) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)

      // Return focus to the element that opened the dialog.
      previouslyFocusedElement.current?.focus()
    }
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()

    if (!trimmedTitle) {
      setValidationError('Please enter a title for your note.')
      titleInputRef.current?.focus()
      return
    }

    if (!trimmedContent) {
      setValidationError('Please enter some content for your note.')
      contentInputRef.current?.focus()
      return
    }

    setValidationError('')
    onSave({ title: trimmedTitle, content: trimmedContent, category })
    onClose()
  }

  return (
    <div className="note-dialog-backdrop">
      <section
        ref={dialogRef}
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

          <button
            className="note-dialog__close"
            type="button"
            onClick={onClose}
            aria-label="Close note form"
          >
            <X size={19} />
          </button>
        </div>

        <form className="note-dialog__form" onSubmit={handleSubmit}>
          <label className="note-dialog__field">
            <span>Title</span>
            <input
              ref={titleInputRef}
              maxLength={100}
              value={title}
              onChange={event => {
                setTitle(event.target.value)
                setValidationError('')
              }}
              placeholder="Give your note a title"
              required
              aria-invalid={validationError && !title.trim() ? true : undefined}
              aria-describedby={validationError && !title.trim() ? 'note-dialog-validation-error' : undefined}
            />
          </label>

          <label className="note-dialog__field">
            <span>Content</span>
            <textarea
              ref={contentInputRef}
              rows={7}
              value={content}
              onChange={event => {
                setContent(event.target.value)
                setValidationError('')
              }}
              placeholder="Start writing..."
              required
              aria-invalid={validationError && title.trim() && !content.trim() ? true : undefined}
              aria-describedby={validationError && title.trim() && !content.trim() ? 'note-dialog-validation-error' : undefined}
            />
          </label>

          {validationError && (
            <p id="note-dialog-validation-error" className="note-dialog__error" role="alert">
              {validationError}
            </p>
          )}

          <label className="note-dialog__field">
            <span>Category</span>
            <select
              value={category}
              onChange={event => setCategory(event.target.value)}
            >
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Ideas">Ideas</option>
            </select>
          </label>

          <div className="note-dialog__actions">
            <button
              className="note-dialog__cancel"
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button className="primary-button" type="submit">
              Create note
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default NoteDialog
