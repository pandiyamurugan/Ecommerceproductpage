import { FaShoppingCart, FaUser,FaBox  } from "react-icons/fa";
import "../App.css";

export default function Header() {

return(

<nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

<div className="container">

{/* Brand */}

<a className="navbar-brand fw-bold" href="#" style={{color:"orange"}}>
  <FaShoppingCart style={{marginRight:"8px"}}/>
  Product
</a>

{/* Mobile Toggle */}

<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#navbarContent"
>

<span className="navbar-toggler-icon"></span>

</button>

{/* Navbar Links */}

<div className="collapse navbar-collapse" id="navbarContent">

<ul className="navbar-nav me-auto mb-2 mb-lg-0">

<li className="nav-item">
<a className="nav-link active" href="#">Home</a>
</li>

<li className="nav-item">
<a className="nav-link" href="#">Products</a>
</li>

<li className="nav-item">
<a className="nav-link" href="#">Categories</a>
</li>

<li className="nav-item">
<a className="nav-link" href="#">About</a>
</li>

</ul>

{/* Search Bar */}

<form className="d-flex me-3">

<input
className="form-control me-2"
type="search"
placeholder="Search products"
/>

<button className="btn btn-outline-light">
Search
</button>

</form>

{/* Icons */}

<div className="text-white fs-5">

<span className="me-3" style={{cursor:"pointer"}}>
<FaShoppingCart/>
</span>

<span style={{cursor:"pointer"}}>
<FaUser/>
</span>

</div>

</div>

</div>

</nav>

)

}