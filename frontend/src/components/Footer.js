export default function Footer() {

return(

<footer className="bg-dark text-light mt-5 pt-5">

<div className="container">

<div className="row">

{/* Column 1 */}

<div className="col-md-3">

<h5 className="mb-3" style={{color:"orange"}}>Product Dashboard</h5>

<p style={{fontSize:"14px"}}>
A simple e-commerce product dashboard built with React and Bootstrap.
This project demonstrates reusable components, filtering, and UI design.
</p>

</div>

{/* Column 2 */}

<div className="col-md-3">

<h5 className="mb-3" style={{color:"orange"}}>Quick Links</h5>

<ul className="list-unstyled">

<li><a href="#" className="text-light text-decoration-none">Home</a></li>

<li><a href="#" className="text-light text-decoration-none">Products</a></li>

<li><a href="#" className="text-light text-decoration-none">Categories</a></li>

<li><a href="#" className="text-light text-decoration-none">About</a></li>

<li><a href="#" className="text-light text-decoration-none">Contact</a></li>

</ul>

</div>

{/* Column 3 */}

<div className="col-md-3">

<h5 className="mb-3" style={{color:"orange"}}>Categories</h5>

<ul className="list-unstyled">

<li>Electronics</li>

<li>Clothing</li>

<li>Footwear</li>

<li>Accessories</li>

<li>Gadgets</li>

</ul>

</div>

{/* Column 4 */}

<div className="col-md-3">

<h5 className="mb-3" style={{color:"orange"}}>Newsletter</h5>

<p style={{fontSize:"14px"}}>
Subscribe for latest updates
</p>

<div className="input-group">

<input
type="email"
className="form-control"
placeholder="Enter email"
/>

<button className="btn " style={{background:"orange"}}>
Subscribe
</button>

</div>



</div>

</div>

<hr className="border-light"/>

<div className="text-center pb-3">

{/* <p className="mb-0">
© 2026 Product Dashboard | Built with React
</p> */}

</div>

</div>

</footer>

)

}