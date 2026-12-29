export default function Filter({ label, options, value, onChange }) {
  return (
    <div className="filter" role="group" aria-label={label}>
      {options.map((o) => <button key={o} aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}
    </div>
  )
}
