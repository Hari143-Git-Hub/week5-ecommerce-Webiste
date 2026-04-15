import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleLogin = (e) => {

e.preventDefault();

/* Get stored credentials */
const savedEmail = localStorage.getItem("userEmail");
const savedPassword = localStorage.getItem("userPassword");

/* Validate user */
if(email === savedEmail && password === savedPassword){

localStorage.setItem("userLoggedIn","true");

alert("Login Successful");

/* Redirect to home */
window.location.href = "/";

}else{

alert("Invalid Email or Password");

}

};

const goRegister = () => {

navigate("/register");

};

return (

<div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">

<div className="backdrop-blur-lg bg-white/20 shadow-2xl rounded-2xl p-10 w-[380px]">

<h2 className="text-3xl font-bold text-white text-center mb-6">
Welcome Back
</h2>

<form onSubmit={handleLogin} className="space-y-5">

<div>
<label className="text-white text-sm block mb-1">
Email Address
</label>

<input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/80 outline-none"
/>
</div>

<div>
<label className="text-white text-sm block mb-1">
Password
</label>

<input
type="password"
placeholder="Enter your password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/80 outline-none"
/>
</div>

<button
type="submit"
className="w-full bg-white text-purple-600 font-semibold py-3 rounded-lg hover:bg-purple-600 hover:text-white transition"
>
Login
</button>

</form>

<p className="text-center text-white mt-5 text-sm">

Don't have an account?

<span
onClick={goRegister}
className="font-semibold cursor-pointer hover:underline ml-1"
>
Register
</span>

</p>

</div>

</div>

);

}

export default Login;