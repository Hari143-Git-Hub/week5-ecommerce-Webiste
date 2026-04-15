import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

function ProductDetail() {

const { id } = useParams();
const [product, setProduct] = useState(null);
const dispatch = useDispatch();

useEffect(() => {
fetchProduct();
}, [id]);

const fetchProduct = async () => {
try {

const res = await getProductById(id);
setProduct(res.data);

} catch (error) {

console.error("Error fetching product", error);

}
};

const handleAddToCart = () => {

console.log("Add to cart clicked", product);   // debug
dispatch(addToCart(product));

alert("Item added to cart");

};

if (!product) return <p>Loading...</p>;

return (

<div
style={{
display: "flex",
gap: "40px",
padding: "40px",
alignItems: "center"
}}
>

{/* Product Image */}

<div>

<img
src={product.thumbnail}
alt={product.title}
onError={(e)=>{e.target.src="https://via.placeholder.com/300"}}
style={{
height: "300px",
objectFit: "contain"
}}
/>

</div>

{/* Product Info */}

<div>

<h2 style={{marginBottom:"10px"}}>
{product.title}
</h2>

<p
style={{
fontSize:"22px",
fontWeight:"bold",
color:"green"
}}
>
${product.price}
</p>

<p style={{marginTop:"10px"}}>
{product.description}
</p>

<p style={{marginTop:"10px"}}>
⭐ Rating: {product.rating}
</p>

<p style={{color:"green"}}>
{product.discountPercentage}% OFF
</p>

<button
onClick={handleAddToCart}
style={{
background:"green",
color:"white",
padding:"10px 20px",
marginTop:"20px",
border:"none",
cursor:"pointer"
}}
>
Add To Cart
</button>

</div>

</div>

);

}

export default ProductDetail;