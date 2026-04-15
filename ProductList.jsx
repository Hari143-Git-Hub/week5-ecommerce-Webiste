import React, { useEffect, useState } from "react";
import { getProducts, getProductsByCategory } from "../services/api";
import ProductCard from "../components/ProductCard/ProductCard";
import { useLocation } from "react-router-dom";

function ProductList() {

const [products, setProducts] = useState([]);
const [search, setSearch] = useState("");
const [sort, setSort] = useState("");
const [category, setCategory] = useState("all");

const location = useLocation();


/* Detect category from URL */

useEffect(() => {

const params = new URLSearchParams(location.search);
const categoryParam = params.get("category");

if (categoryParam) {
setCategory(categoryParam);
fetchCategoryProducts(categoryParam);
} else {
setCategory("all");
fetchProducts();
}

}, [location]);



/* Fetch all products */

const fetchProducts = async () => {

try {

const res = await getProducts();
setProducts(res.data.products);

} catch (error) {

console.error("Error fetching products", error);

}

};



/* Fetch products by category */

const fetchCategoryProducts = async (cat) => {

try {

const res = await getProductsByCategory(cat);
setProducts(res.data.products);

} catch (error) {

console.error("Error fetching category products", error);

}

};



/* Search filtering */

let filteredProducts = products.filter(product =>
product.title.toLowerCase().includes(search.toLowerCase())
);



/* Sorting */

if (sort === "low") {
filteredProducts.sort((a,b) => a.price - b.price);
}

if (sort === "high") {
filteredProducts.sort((a,b) => b.price - a.price);
}



return (

<div style={{padding:"20px"}}>

<h1 style={{fontSize:"28px",marginBottom:"20px"}}>
Product Catalog
</h1>


{/* Filters Row */}

<div style={{
display:"flex",
gap:"10px",
marginBottom:"20px"
}}>


{/* Search */}

<input
type="text"
placeholder="Search products..."
value={search}
onChange={(e) => setSearch(e.target.value)}
style={{
padding:"8px",
border:"1px solid #ccc"
}}
/>



{/* Category */}

<select
value={category}
onChange={(e)=>{

const selectedCategory = e.target.value;
setCategory(selectedCategory);

if(selectedCategory === "all"){
fetchProducts();
}else{
fetchCategoryProducts(selectedCategory);
}

}}
style={{
padding:"8px"
}}
>

<option value="all">All Categories</option>

<option value="smartphones">Mobiles</option>

<option value="laptops">Laptops</option>

<option value="fragrances">Beauty</option>

<option value="skincare">Skincare</option>

<option value="groceries">Groceries</option>

<option value="home-decoration">Home</option>

<option value="furniture">Furniture</option>

<option value="mens-shirts">Men Fashion</option>

<option value="womens-dresses">Women Fashion</option>

<option value="mens-shoes">Toys</option>

<option value="womens-shoes">Sports</option>

</select>



{/* Sort */}

<select
value={sort}
onChange={(e)=>setSort(e.target.value)}
style={{
padding:"8px"
}}
>

<option value="">Sort</option>

<option value="low">Price Low to High</option>

<option value="high">Price High to Low</option>

</select>

</div>



{/* Product Grid */}

<div
style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",
gap:"20px"
}}
>

{filteredProducts.map(product => (

<ProductCard
key={product.id}
product={product}
/>

))}

</div>

</div>

);

}

export default ProductList;