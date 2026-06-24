const ProductCard = ({ product }) => {
  const updatedDate = new Date(product.updatedAt).toLocaleString();
  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-600">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
          {product.category}
        </span>
        <span className="text-sm font-semibold text-slate-300">${product.price.toFixed(2)}</span>
      </div>
      <h3 className="text-xl font-semibold text-white">{product.name}</h3>
      <p className="mt-4 text-sm leading-6 text-slate-400">Updated {updatedDate}</p>
    </div>
  );
};

export default ProductCard;
