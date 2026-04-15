import React from "react";
import { useNavigate } from "react-router-dom";

function CategoryBar() {

const navigate = useNavigate();

const categories = [
"For You",
"Fashion",
"Mobiles",
"Beauty",
"Electronics",
"Home",
"Appliances",
"Toys",
"Sports",
"Books",
"Furniture"
];

/* Mapping UI categories → DummyJSON categories */

const categoryMap = {

fashion: "mens-shirts",
mobiles: "smartphones",
beauty: "fragrances",
electronics: "laptops",
home: "home-decoration",
appliances: "groceries",
toys: "mens-shoes",
sports: "womens-shoes",
books: "skincare",
furniture: "furniture"

};

const handleClick = (item) => {

if (item === "For You") {
navigate("/products");
return;
}

const mappedCategory = categoryMap[item.toLowerCase()];

navigate(`/products?category=${mappedCategory}`);

};

return (

<div style={{
display:"flex",
justifyContent:"space-around",
padding:"12px",
borderBottom:"1px solid #ddd",
background:"#fff"
}}>

{categories.map((item,index)=>(
<div
key={index}
onClick={()=>handleClick(item)}
style={{
cursor:"pointer",
fontWeight:"500"
}}
>
{item}
</div>
))}

</div>

);

}

export default CategoryBar;