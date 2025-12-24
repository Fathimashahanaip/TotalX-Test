import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'

import Login from './Login/Login'
import VerifyCode from './Verifycode/VerifyCode'
import Signup from './Signup/Signup'
import Logout from './Logout/Logout'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'

function App() {
  // const [count, setCount] = useState(0)
const showOtp = useSelector((state) => state.user.showotp);
  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/verify" element={<VerifyCode />} />
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/home' element={<Logout/>}></Route>
      </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
