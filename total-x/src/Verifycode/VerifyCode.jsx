

import { useDispatch, useSelector } from "react-redux";
import { auth, db } from "../firebase";
import { PhoneAuthProvider, signInWithCredential } from "firebase/auth";
import { setOtp } from "../UserReducer";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import login from "../assets/login.png";
import { doc, getDoc } from "firebase/firestore";
import "./Verify.css";

export default function VerifyCode() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const otp = useSelector((state) => state.user.otp);
  const verificationId =
    useSelector((state) => state.user.verificationId) ||
    sessionStorage.getItem("verificationId");

const verifyOtp = async () => {
  if (!verificationId) {
    alert("Session expired. Please request OTP again.");
    navigate("/");
    return;
  }

  if (otp.length !== 6) {
    alert("Enter a valid 6-digit OTP");
    return;
  }


  try {
    const credential = PhoneAuthProvider.credential(
      verificationId,
      otp
    );

    await signInWithCredential(auth, credential);
    navigate("/home");
  } catch (error) {
    console.error(error);
    alert("Invalid OTP or expired. Please try again.");
    navigate('/signup')
  }
};


  const handleVerifyClick = (e) => {
    e.preventDefault(); // Prevent form submission
    verifyOtp();
  };



  return (
<div><div className='logoimage'><img src={logo} height={70} width={70}/></div>
<div className="min-h-screen grid grid-cols-2 bg-gray-800">
    



  {/* LEFT SIDE */}
  <div className="lg:w-1/2 w-full flex items-center justify-center px-6">

    <>
  
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
 
        <Link to='/'><h5>◀ Back to Login</h5></Link>
        
        <h2>Verify Code</h2>
        <h5>Enter code</h5>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form >
            <div>
            
              <div className="mt-2">
                <input
                  id="email"
                  name="text"
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
  onChange={(e) => dispatch(setOtp(e.target.value.replace(/\D/g, "")))}

                          // onClick={verifyOtp}
                  className="input-f block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

      
                    <p className=" mt-10 text-center text-sm/6 text-gray-400">
           Didn't Receive a Code
            {/* < href="#" className="signup font-semibold text-indigo-400 hover:text-red-300"> */}
             <button type="button" onClick={() => navigate("/")}>
  Resend
</button>
            
          </p>

            <div>
    <button
  type="button"
  onClick={verifyOtp}
  className="login-button flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white"
>
  Verify
</button>

            </div>
          </form>

  
        </div>
      </div>
    </>


  </div>

  {/* RIGHT SIDE */}
  <div className="lg:w-1/2 w-full flex items-center justify-center  pr-10">
    <img
      src={login}
      alt="Login illustration"
      className="max-w-md w-full"
    />
  </div>

</div>
</div>

  )
}
