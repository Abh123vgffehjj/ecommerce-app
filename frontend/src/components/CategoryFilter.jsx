const CategoryFilter = ({ categories = [], selected, onSelect }) => (
  <div className="flex flex-wrap gap-2">
    <button
      onClick={() => onSelect('')}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        !selected
          ? 'bg-brand-600 text-white'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
      }`}
    >
      All
    </button>
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => onSelect(cat)}
        className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
          selected === cat
            ? 'bg-brand-600 text-white'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
        }`}
      >
        {cat}
      </button>
    ))}
  </div>
);

export default CategoryFilter;
