import React, { useState } from "react";

function Checkout() {

const [form, setForm] = useState({
name:"",
email:"",
address:""
});

const handleChange = (e) => {

setForm({
...form,
[e.target.name]: e.target.value
});

};

const handleSubmit = (e) => {

e.preventDefault();

if(!form.name || !form.email || !form.address){

alert("Please fill all fields");

return;

}

alert("Order placed successfully!");

};

return (

<div style={{maxWidth:"500px",margin:"auto"}}>

<h2>Checkout</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Full Name"
value={form.name}
onChange={handleChange}
style={{display:"block",margin:"10px 0",width:"100%",padding:"8px"}}
/>

<input
type="email"
name="email"
placeholder="Email"
value={form.email}
onChange={handleChange}
style={{display:"block",margin:"10px 0",width:"100%",padding:"8px"}}
/>

<textarea
name="address"
placeholder="Address"
value={form.address}
onChange={handleChange}
style={{display:"block",margin:"10px 0",width:"100%",padding:"8px"}}
/>

<button
type="submit"
style={{
padding:"10px",
background:"#2874f0",
color:"white",
border:"none"
}}
>
Place Order
</button>

</form>

</div>

);

}

export default Checkout;