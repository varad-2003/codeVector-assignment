const FilterBar = ({ categories, value, onChange }) => (
  <div className="mt-6 flex flex-wrap items-center gap-3">
    {categories.map((categoryOption) => (
      <button
        key={categoryOption}
        type="button"
        onClick={() => onChange(categoryOption)}
        className={`rounded-full px-4 py-2 text-sm transition ${
          categoryOption === value
            ? 'bg-slate-100 text-slate-950 shadow-lg'
            : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-slate-100'
        }`}
      >
        {categoryOption === 'all' ? 'All categories' : categoryOption}
      </button>
    ))}
  </div>
);

export default FilterBar;
