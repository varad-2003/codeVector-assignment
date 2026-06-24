import ProductCard from './ProductCard.jsx';

const ProductGrid = ({ products, loading }) => (
  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
    {products.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))}
    {loading && Array.from({ length: 6 }).map((_, index) => (
      <div key={index} className="h-44 animate-pulse rounded-3xl bg-slate-900" />
    ))}
  </div>
);

export default ProductGrid;
