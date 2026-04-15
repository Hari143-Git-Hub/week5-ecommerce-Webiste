import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";

function ProductCard({ product }) {

const dispatch = useDispatch();

const handleAddToCart = (e) => {
e.stopPropagation();
dispatch(addToCart(product));
};

return (

<div
style={{
border: "1px solid #e0e0e0",
borderRadius: "10px",
padding: "15px",
background: "white",
textAlign: "center",
transition: "0.3s",
cursor: "pointer",
boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
}}

onMouseEnter={(e)=>e.currentTarget.style.boxShadow="0 8px 20px rgba(0,0,0,0.15)"}
onMouseLeave={(e)=>e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,0.05)"}
>

{/* Product Image */}

<img
src={product.thumbnail}
alt={product.title}
loading="lazy"
onError={(e)=>{e.target.src="https://via.placeholder.com/200"}}
style={{
height: "160px",
width: "100%",
objectFit: "contain",
marginBottom: "10px"
}}
/>

{/* Title */}

<h3
style={{
fontSize: "14px",
minHeight: "40px",
color: "#333"
}}
>
{product.title.substring(0,40)}...
</h3>

{/* Rating */}

<p style={{ color: "#388e3c", fontSize: "13px", marginTop: "4px" }}>
⭐ {product.rating}
</p>

{/* Price */}

<p
style={{
fontWeight: "bold",
marginTop: "6px",
fontSize: "16px"
}}
>
${product.price}
</p>

{/* Discount */}

<p style={{color:"green",fontSize:"13px"}}>
{product.discountPercentage}% OFF
</p>

{/* Buttons */}

<div style={{ marginTop: "12px", display:"flex", justifyContent:"center", gap:"10px" }}>

<Link to={`/product/${product.id}`}>
<button
style={{
padding: "6px 12px",
border: "none",
background: "#2874f0",
color: "white",
borderRadius: "5px",
cursor: "pointer"
}}
>
View
</button>
</Link>

<button
onClick={handleAddToCart}
style={{
padding: "6px 12px",
border: "none",
background: "#ff9f00",
color: "white",
borderRadius: "5px",
cursor: "pointer"
}}
>
Add to Cart
</button>

</div>

</div>

);

}

export default ProductCard;