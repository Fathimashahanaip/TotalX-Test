import React from "react";
import signup from "../assets/signup.png";
import { useSelector, useDispatch } from "react-redux";
import { updateField, resetAuth, setUid } from"../UserReducer";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import './Signup.css'
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate=useNavigate()
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.user);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    dispatch(updateField({ field: name, value: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.agreed) {
      alert("You must agree to the terms and privacy policy!");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;
      dispatch(setUid(user.uid));
     navigate('/home')
      dispatch(resetAuth());
    } catch (error) {
      console.error("Firebase Error:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
  <div className="lg:w-1/2 w-full flex items-center justify-center px-6">
  <img src={signup}/>

</div>
 <div className="lg:w-1/2 w-full flex items-center justify-center  pr-10">
    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-gray-800">Sign up</h1>
          <p className="text-gray-600 text-sm">
            Make your travel wishlist, we’ll do the rest.
          </p>
          <p className="text-gray-600 text-sm">
            Let’s get you all set up so you can access your personal account.
          </p>
        </div>

        {/* Form */}
        <form className="form-details flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
              className="flex-1 border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
             value={formData.email}
              onChange={handleChange}
            className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="password"
             name="password"
            placeholder="Password"
            value={formData.password}
              onChange={handleChange}
            className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Checkbox */}
          <label className="flex items-center gap-2 text-gray-600 text-sm">
            <input type="checkbox" name="agreed" className="w-4 h-4" checked={formData.agreed}
                onChange={handleChange}/>
            I agree to all the<span style={{color:'red'}}>Terms </span> and <span style={{color:'red'}}>Privacy Policies</span>
          </label>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-indigo-500 text-white py-3 rounded-md hover:bg-indigo-600 transition"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <p className="text-gray-600 text-sm text-center">
          Already have an account?{" "}
          <a href="/" className="text-indigo-500 font-medium">
          <span style={{color:'red'}}>
            Login
            </span>
          </a>
        </p>
      </div>
    </div>      {/* Signup Card */}
   
    </div>
  );
}
