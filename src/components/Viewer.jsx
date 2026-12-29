import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

// Full-size pictures. view: { items: [{ src, alt, caption }], at } or null.
export default function Viewer({ view, onChange }) {
  const ref = useRef(null)
  const open = Boolean(view)
  useEffect(() => { if (open) ref.current.showModal() }, [open])
  const item = view?.items[view.at]
  const many = view?.items.length > 1
  const go = (d) => onChange({ ...view, at: (view.at + d + view.items.length) % view.items.length })
  const key = (e) => {
    if (!many) return
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }
  return (
    <dialog className="viewer" ref={ref} aria-label={item?.caption ?? item?.alt} onClose={() => onChange(null)} onKeyDown={key} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <button className="viewer__close" aria-label="Close" onClick={() => ref.current.close()}><X size={22} /></button>
      {item && <img key={item.src} src={item.src} alt={item.alt} />}
      <div className="viewer__bar">
        {many && <button aria-label="Previous picture" onClick={() => go(-1)}><ChevronLeft size={22} /></button>}
        <p aria-live="polite">{item?.caption ?? item?.alt}{many && ` (${view.at + 1} of ${view.items.length})`}</p>
        {many && <button aria-label="Next picture" onClick={() => go(1)}><ChevronRight size={22} /></button>}
      </div>
    </dialog>
  )
}
