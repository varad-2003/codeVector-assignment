const PaginationStatus = ({ loaded, hasMore }) => (
  <div className="rounded-3xl border border-slate-800 bg-slate-900/90 px-6 py-4 text-sm text-slate-400">
    <p>{loaded} products loaded</p>
    <p>{hasMore ? 'More products are available.' : 'End of results.'}</p>
  </div>
);

export default PaginationStatus;
