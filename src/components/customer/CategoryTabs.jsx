export default function CategoryTabs({ categories, active, onChange, allLabel }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      <button
        onClick={() => onChange('all')}
        className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
          active === 'all'
            ? 'border-ink bg-ink text-paper'
            : 'border-ink/15 bg-paper text-ink hover:bg-ink/5'
        }`}
      >
        {allLabel}
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            active === cat.id
              ? 'border-ink bg-ink text-paper'
              : 'border-ink/15 bg-paper text-ink hover:bg-ink/5'
          }`}
        >
          <span className="mr-1">{cat.icon}</span>
          {cat.name}
        </button>
      ))}
    </div>
  )
}
