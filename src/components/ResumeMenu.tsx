import { Download } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { resumes } from '../data/profile'
import './ResumeMenu.css'

const MENU_WIDTH = 288
const GAP = 10
const EDGE = 12

// A resume button that asks for the language first. The menu is a native modal <dialog>, so the
// browser handles focus, Escape and stacking, also above the 3D scene and the iOS screens.
const ResumeMenu = ({ className, children }: { className?: string; children: ReactNode }) => {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDialogElement>(null)

  const close = () => menuRef.current?.close()

  // Opens next to the button: below it when there is room, otherwise above.
  const open = () => {
    const trigger = triggerRef.current
    const menu = menuRef.current
    if (!trigger || !menu) return

    const rect = trigger.getBoundingClientRect()
    menu.showModal()

    const alignRight = rect.left + MENU_WIDTH + EDGE > window.innerWidth
    const left = alignRight ? rect.right - MENU_WIDTH : rect.left
    const fitsBelow = rect.bottom + GAP + menu.offsetHeight + EDGE <= window.innerHeight
    const top = fitsBelow ? rect.bottom + GAP : rect.top - GAP - menu.offsetHeight

    menu.style.left = `${Math.max(EDGE, Math.min(left, window.innerWidth - MENU_WIDTH - EDGE))}px`
    menu.style.top = `${Math.max(EDGE, top)}px`
    menu.style.transformOrigin = `${alignRight ? 'right' : 'left'} ${fitsBelow ? 'top' : 'bottom'}`
  }

  // The position belongs to the old window size, so a resize or rotation closes the menu.
  useEffect(() => {
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <>
      <button ref={triggerRef} type="button" aria-haspopup="dialog" onClick={open} className={className}>
        {children}
      </button>

      <dialog
        ref={menuRef}
        aria-label="Choose the resume language"
        className="landing resume-menu"
        style={{ width: MENU_WIDTH }}
        // The content fills the dialog, so a click on the dialog itself is a click outside.
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <ul className="p-2">
          {resumes.map((resume) => (
            <li key={resume.lang}>
              <a
                href={resume.url}
                download={resume.fileName}
                onClick={close}
                className="group flex items-center gap-3.5 rounded-xl p-2 transition-colors hover:bg-ink/8 focus-visible:bg-ink/8 active:bg-ink/12"
              >
                <img
                  src={resume.preview}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="h-[62px] w-11 rounded-[4px] object-cover object-top ring-1 ring-line"
                />
                <span className="flex-1 text-left leading-tight" lang={resume.lang}>
                  <span className="block text-[0.9375rem] font-semibold text-ink">{resume.language}</span>
                  <span className="mt-1 block text-[0.8125rem] text-ink-soft">{resume.title}, PDF</span>
                </span>
                <Download aria-hidden className="mr-1.5 size-[1.125rem] text-ink-soft transition-colors group-hover:text-accent-text" />
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  )
}

export default ResumeMenu
