import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {

const cartItems = useSelector((state) => state.cart.cartItems) || [];

const [search, setSearch] = useState("");
const navigate = useNavigate();

/* Search */

const handleSearch = (e) => {

if(e.key === "Enter" && search.trim() !== ""){

navigate(`/products?search=${search}`);

setSearch("");

}

};

/* Logout */

const handleLogout = () => {

localStorage.removeItem("userLoggedIn");

alert("Logged out successfully");

navigate("/login");

};

return (

<header
style={{
display: "flex",
alignItems: "center",
justifyContent: "space-between",
padding: "20px 40px",
color: "white",
backgroundImage:
"url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop')",
backgroundSize: "cover",
backgroundPosition: "center",
position: "relative"
}}
>

{/* Overlay */}

<div
style={{
position: "absolute",
top: 0,
left: 0,
right: 0,
bottom: 0,
background: "rgba(0,0,0,0.6)"
}}
></div>

{/* Header Content */}

<div
style={{
display:"flex",
alignItems:"center",
width:"100%",
justifyContent:"space-between",
position:"relative"
}}
>

<h2 style={{fontWeight:"bold"}}>
E-Commerce
</h2>

{/* Search */}

<input
type="text"
placeholder="Search products..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
onKeyDown={handleSearch}
style={{
width:"40%",
padding:"8px",
borderRadius:"5px",
border:"none",
outline:"none"
}}
/>

{/* Navigation */}

<nav style={{display:"flex",gap:"20px",alignItems:"center"}}>

<Link to="/" style={{color:"white",textDecoration:"none"}}>
Home
</Link>

<Link to="/products" style={{color:"white",textDecoration:"none"}}>
Products
</Link>

<Link to="/cart" style={{color:"white",textDecoration:"none"}}>
Cart ({cartItems.length})
</Link>

<button
onClick={handleLogout}
style={{
background:"#ff4d4d",
color:"white",
border:"none",
padding:"6px 14px",
borderRadius:"6px",
cursor:"pointer"
}}
>
Logout
</button>

</nav>

</div>

</header>

);

}

export default Header;