import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header/Header";
import CategoryBar from "./components/Header/CategoryBar";

import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import Checkout from "./components/Checkout/Checkout";

import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {

const isLoggedIn = localStorage.getItem("userLoggedIn") === "true";

return (

<BrowserRouter>

{/* Show Header only when user logged in */}
{isLoggedIn && (
<>
<Header />
<CategoryBar />
</>
)}

<main
style={{
maxWidth: "1200px",
margin: "auto",
padding: "20px"
}}
>

<Routes>

{/* Authentication Routes */}

<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />

{/* Protected Routes */}

<Route
path="/"
element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
/>

<Route
path="/products"
element={isLoggedIn ? <ProductList /> : <Navigate to="/login" />}
/>

<Route
path="/product/:id"
element={isLoggedIn ? <ProductDetail /> : <Navigate to="/login" />}
/>

<Route
path="/cart"
element={isLoggedIn ? <CartPage /> : <Navigate to="/login" />}
/>

<Route
path="/checkout"
element={isLoggedIn ? <Checkout /> : <Navigate to="/login" />}
/>

{/* Redirect unknown routes */}

<Route path="*" element={<Navigate to={isLoggedIn ? "/" : "/login"} />} />

</Routes>

</main>

</BrowserRouter>

);

}

export default App;