import React from "react";
import './Logout.css'
import logo from '../assets/logo.png'
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate=useNavigate()
  const logout=()=>{
    sessionStorage.clear()
    navigate('/')
  }
  return (
    <div>
           <div className="logo">
            <img src={logo} width={70} height={70}/>
        </div>
        


    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
     
      <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col gap-6 w-full max-w-sm text-center">
        {/* Tagline */}
        <h2 className="text-xl font-semibold text-gray-800">
          Make your travel wishlist, we’ll do the rest
        </h2>

        {/* Phone Number */}
        <p className="text-gray-600 font-medium text-lg">+91 9876543210</p>

        {/* Log Out Button */}
        <button className="logout-button bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition" onClick={logout}>
          Log Out
        </button>
      </div>
    </div>
        </div>
  );
}
 