import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  return (
    <div className="row">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}