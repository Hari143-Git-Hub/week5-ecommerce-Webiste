import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../store/cartSlice";
import { Link } from "react-router-dom";

function CartPage() {

const cartItems = useSelector((state) => state.cart.cartItems);
const dispatch = useDispatch();

const totalPrice = cartItems.reduce(
(sum,item) => sum + item.price * item.quantity,
0
);

return (

<div style={{padding:"20px"}}>

<h2 style={{marginBottom:"20px"}}>
Shopping Cart
</h2>

{cartItems.length === 0 ? (

<p>Your cart is empty</p>

) : (

cartItems.map(item => (

<div
key={item.id}
style={{
display:"flex",
alignItems:"center",
justifyContent:"space-between",
border:"1px solid #ddd",
padding:"15px",
marginBottom:"15px",
borderRadius:"8px",
gap:"15px"
}}
>

{/* Product Image */}

<img
src={item.thumbnail}
alt={item.title}
style={{height:"80px",objectFit:"contain"}}
/>

{/* Title */}

<h4 style={{flex:1}}>
{item.title}
</h4>

{/* Price */}

<p>${item.price}</p>

{/* Quantity Controls */}

<div>

<button
onClick={() => dispatch(removeFromCart(item.id))}
style={{padding:"5px 10px"}}
>
-
</button>

<span style={{margin:"0 10px"}}>
{item.quantity}
</span>

<button
onClick={() => dispatch(addToCart(item))}
style={{padding:"5px 10px"}}
>
+
</button>

</div>

{/* Subtotal */}

<p>
${(item.price * item.quantity).toFixed(2)}
</p>

</div>

))

)}

{/* Total Section */}

{cartItems.length > 0 && (

<div
style={{
marginTop:"30px",
padding:"20px",
borderTop:"2px solid #ddd",
textAlign:"right"
}}
>

<h3>Total: ${totalPrice.toFixed(2)}</h3>

<Link to="/checkout">

<button
style={{
marginTop:"10px",
padding:"10px 20px",
background:"#2874f0",
color:"white",
border:"none",
borderRadius:"5px",
cursor:"pointer"
}}
>
Proceed to Checkout
</button>

</Link>

</div>

)}

</div>

);

}

export default CartPage;