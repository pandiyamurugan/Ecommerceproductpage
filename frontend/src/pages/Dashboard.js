import { useState } from "react";
import productsData from "../products";
import ProductList from "../components/ProductList";
import "../App.css"

export default function Dashboard(){

const [filter,setFilter]=useState("All")

const filteredProducts = productsData.filter(product => {

if(filter==="All") return true
if(filter==="InStock") return product.inStock
if(filter==="OutStock") return !product.inStock

return product.category===filter

})

return(

<div className="container py-4">

<h2 className="dashboard-title mb-4 text-center eccomerce-title">
ONLINE STORE PRODUCT
</h2>

<div className="text-center mb-4">

<button
className="btn  filter-btn me-2"
style={{background:"orange",color:"white",fontWeight:"bold",borderRadius:"5px"}}
onClick={()=>setFilter("All")}
>
All
</button>

<button
className="btn filter-btn me-2"
style={{background:"orange",color:"white",fontWeight:"bold",borderRadius:"5px"}}
onClick={()=>setFilter("Electronics")}
>
Electronics
</button>

<button
className="btn  filter-btn me-2"
style={{background:"orange",color:"white",fontWeight:"bold",borderRadius:"5px"}}
onClick={()=>setFilter("Clothing")}
>
Clothing
</button>

<button
className="btn  filter-btn me-2"
style={{background:"orange",color:"white",fontWeight:"bold",borderRadius:"5px"}}
onClick={()=>setFilter("InStock")}
>
In Stock
</button>

<button
className="btn  filter-btn"
style={{background:"orange",color:"white",fontWeight:"bold",borderRadius:"5px"}}
onClick={()=>setFilter("OutStock")}
>
Out Of Stock
</button>

</div>

<ProductList products={filteredProducts}/>

</div>

)

}