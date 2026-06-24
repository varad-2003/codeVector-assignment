const Navbar = () => (
  <header className="border-b border-slate-800 bg-slate-950/95 px-4 py-5 shadow-soft backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Inventory explorer</p>
        <h2 className="text-2xl font-semibold text-white">Product browser</h2>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-400">
        Sorted by <span className="font-semibold text-slate-100">updatedAt desc</span>
      </div>
    </div>
  </header>
);

export default Navbar;
