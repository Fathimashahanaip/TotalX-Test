import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import store from './Store.js'
import { BrowserRouter } from 'react-router-dom'

// import { useReducer } from './UserReducer.jsx'
// const store=configureStore({
//   reducer:{
//     user:useReducer 
//   }
// })

createRoot(document.getElementById('root')).render(

  
  <React.StrictMode>
    <Provider store={store}>
      
  
       <App />

    </Provider>
   
  </React.StrictMode>,
)
