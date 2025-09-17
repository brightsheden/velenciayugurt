import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import HomeScreen from './screens/HomeScreen.jsx';
import ProductDetails from './screens/ProductDetails.jsx';
import Cart from './components/Cart.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeScreen/>
  },
  {
    path:"product/:id",
    element:<ProductDetails/>
  },
  {
    path: "/cart",
    element: <Cart />
  }
  
]);



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   
      <RouterProvider router={router} />
     
  </React.StrictMode>,
)
