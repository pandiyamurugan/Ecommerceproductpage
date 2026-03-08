export default function ProductCard({ product }) {

return (

<div className="col-lg-4 col-md-6 mb-4">

<div className="card product-card h-100">

<div style={{overflow:"hidden"}}>

<img
src={product.image}
className="card-img-top product-img"
style={{height:"300px"}}
alt={product.title}
/>

</div>

<div className="card-body">

<h5 className="card-title fw-bold">
{product.title}
</h5>

<p className="product-price">
₹{product.price}
</p>

<p className="text-muted">
Category: {product.category}
</p>

{product.inStock ? (

<span className="badge bg-success">
In Stock
</span>

) : (

<span className="badge bg-danger">
Out Of Stock
</span>

)}

</div>

</div>

</div>

)

}