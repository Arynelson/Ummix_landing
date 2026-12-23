// One choice among a few: used by the filters of the category list and by the levels of a category.
export default function Chips({ label, options, value, onChange }) {
  return (
    <div className="aw-chips" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>{option.label}</button>
      ))}
    </div>
  )
}
