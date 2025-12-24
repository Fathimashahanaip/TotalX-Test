import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPhone } from "../UserReducer";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import loginImg from "../assets/login.png";
import "./Login.css";
import { setVerificationId } from "../UserReducer";


export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const phone = useSelector((state) => state.user.phone);
  const [loading, setLoading] = useState(false);

  // Initialize reCAPTCHA
useEffect(() => {
  if (window.recaptchaVerifier) return; // prevents duplicate creation

  window.recaptchaVerifier = new RecaptchaVerifier(
    auth,                     // ✅ auth FIRST
    "recaptcha-container",    // ✅ container SECOND
    {
      size: "invisible",
      callback: () => {
        console.log("reCAPTCHA solved");
      },
    }
  );

  // ✅ Development only
  window.recaptchaVerifier.appVerificationDisabledForTesting = true;
}, []);


  
  

  const requestOtp = async () => {
    if (!window.recaptchaVerifier) {
      console.error("reCAPTCHA not initialized!");
      return;
    }

    const cleanedPhone = phone.replace(/\D/g, "").slice(-10);

    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      alert("Enter a valid 10-digit Indian phone number");
      return;
    }

    try {
      setLoading(true);
      const fullPhone = `+91${cleanedPhone}`;

      const confirmation = await signInWithPhoneNumber(
        auth,
        fullPhone,
        window.recaptchaVerifier
      );
      dispatch(setVerificationId(confirmation.verificationId)); 

      // Save verificationId for OTP verification page
      sessionStorage.setItem("verificationId", confirmation.verificationId);
     
      navigate("/verify"); // navigate to OTP verification page
    } catch (error) {
      console.error("Firebase Error:", error);
      alert(error.message);
      setLoading(false);
    }
  };
  return (
<div><div className='logoimage'><img src={logo} height={70} width={70}/></div>
<div className="min-h-screen grid grid-cols-2 bg-gray-800">
    



  {/* LEFT SIDE */}
  <div className="lg:w-1/2 w-full flex items-center justify-center px-6">

    <>
 
      <div className="flex min-h-full flex-col justify-center px-6  lg:px-8">
  
        <h2>Login</h2>
        <h5>Login to access your travrlelwise account</h5>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="form-data space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Phone Number
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="hone"
                  type="text"
                  required
                  autoComplete="email"
                  placeholder='Phone Number'
                 
                   onChange={(e) => dispatch(setPhone(e.target.value))}
        
                  className=" w-full border px-3 py-2 rounded input-f block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

  
            <div>
              
              <button
             onClick={requestOtp}
                type="button"
                className="login-button flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                
             Get OTP
              </button>
            
            </div>
          </form>

          <p className=" mt-10 text-center text-sm/6 text-gray-400">
            Don't have an account
          
             <a href="/signup" className="signup font-semibold text-indigo-400 hover:text-red-300">
             <i>Sign up</i> 
            </a>
            
           
          </p>
        </div>
      </div>
   
    </>


  </div>

  {/* RIGHT SIDE */}
  <div className="lg:w-1/2 w-full flex items-center justify-center  pr-10">
    <img
      src={loginImg}
      alt="Login illustration"
      className="max-w-md w-full"
    />
  </div>

</div>
<div id="recaptcha-container" style={{ display: "none" }}></div>

</div>

  )
}
