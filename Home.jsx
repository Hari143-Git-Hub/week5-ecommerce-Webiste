import React from "react";
import { Link } from "react-router-dom";

function Home() {

return (

<div>

{/* Banner Section */}

<div
style={{
display:"flex",
gap:"20px",
marginBottom:"30px"
}}
>

{/* Main Banner */}

<img
src="https://rukminim2.flixcart.com/fk-p-flap/1600/270/image/7f8c5e9e3e9b6e1d.jpg"
alt="sale"
style={{
width:"70%",
borderRadius:"10px",
objectFit:"cover"
}}
/>

{/* Side Banner */}

<img
src="https://rukminim2.flixcart.com/fk-p-flap/520/280/image/6a1b8a5c33d1b1fd.jpg"
alt="offer"
style={{
width:"30%",
borderRadius:"10px",
objectFit:"cover"
}}
/>

</div>


{/* Spotlight Section */}

<div
style={{
background:"#e8f0ee",
padding:"20px",
borderRadius:"10px"
}}
>

<h2 style={{marginBottom:"20px"}}>
Spotlight's On
</h2>

<div
style={{
display:"grid",
gridTemplateColumns:"repeat(4,1fr)",
gap:"20px"
}}
>

<img
src="https://rukminim2.flixcart.com/image/312/312/xif0q/shoe/q/j/m/7-gd0606-7-adidas-cblack-ftwwht-cblack-original-imagqjhguh2j2g7y.jpeg"
style={{width:"100%",borderRadius:"8px"}}
/>

<img
src="https://rukminim2.flixcart.com/image/312/312/xif0q/slipper-flip-flop/d/h/p/6-rc-2245-olive-6-red-chief-olive-original-imagg7vxtkq3b7hp.jpeg"
style={{width:"100%",borderRadius:"8px"}}
/>

<img
src="https://rukminim2.flixcart.com/image/312/312/xif0q/kurta/q/7/l/m-kurta-goldn-original-imag3h5j3zpxh4qg.jpeg"
style={{width:"100%",borderRadius:"8px"}}
/>

<img
src="https://rukminim2.flixcart.com/image/312/312/xif0q/chopper/w/g/z/1-hand-vegetable-chopper-original-imagf2m5gk5zgfzy.jpeg"
style={{width:"100%",borderRadius:"8px"}}
/>

</div>


{/* View Products Button */}

<div style={{marginTop:"20px"}}>

<Link to="/products">

<button
style={{
padding:"10px 20px",
background:"#2874f0",
color:"white",
border:"none",
borderRadius:"5px",
cursor:"pointer"
}}
>
Browse All Products
</button>

</Link>

</div>

</div>

</div>

);

}

export default Home;