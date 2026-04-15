import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleRegister = (e) => {

e.preventDefault();

/* Check if user already exists */
const existingEmail = localStorage.getItem("userEmail");

if(existingEmail === email){
alert("User already registered. Please login.");
navigate("/login");
return;
}

/* Save credentials */
localStorage.setItem("userEmail",email);
localStorage.setItem("userPassword",password);

alert("Registration Successful");

/* Clear fields */
setEmail("");
setPassword("");

/* Redirect to login */
navigate("/login");

};

return (

<div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500">

<div className="backdrop-blur-lg bg-white/20 shadow-2xl rounded-2xl p-10 w-[380px]">

<h2 className="text-3xl font-bold text-white text-center mb-6">
Create Account
</h2>

<form onSubmit={handleRegister} className="space-y-5">

<div>

<label className="text-white text-sm block mb-1">
Email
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
placeholder="Create password"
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

Register

</button>

</form>

<p className="text-center text-white mt-5 text-sm">

Already have an account?

<span
onClick={()=>navigate("/login")}
className="cursor-pointer font-semibold ml-1 hover:underline"
>

Login

</span>

</p>

</div>

</div>

);

}

export default Register;