import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/render/MainLayout';
import Home from './components/pages/Home/Home';
import About from './components/pages/About/About';
import Shop from './components/pages/Shop/Shop-page';
import Blogs from './components/pages/Blogs/Blogs';
import Blogsdetail from './components/pages/Blogs/Blogs-detail/Blogs-detail';
import ContactUs from './components/pages/ContactUs/ContactUs';
import Myaccount from './components/pages/Myaccount/Myaccount';
import Login from './components/pages/Login/Login';
import Wishlist from './components/pages/Wishlist/Wishlist';
import Cart from './components/pages/Cart/Cart';
import Checkout from './components/pages/Checkout/Checkout';
import F04 from './components/pages/404/F04/F04';
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Home page */}
        <Route index element={<Home />} />

        {/* Main layout */}
        <Route path="/" element={<MainLayout />}>
          <Route path="about" element={<About />} />
          <Route path="shop" element={<Shop />} />

          {/* Blogs list page */}
          <Route path="blog" element={<Blogs />} />

          {/* Blog detail page (dynamic) */}
          <Route path="blog/:id" element={<Blogsdetail />} />
          <Route path="contact" element={<ContactUs />} />
          
          <Route path="my-account" element={<Myaccount />} />
          <Route path="login" element={<Login />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path='cart' element={<Cart />}/>
          <Route path='checkout' element={<Checkout />}/>
  <Route path="*" element={<F04 />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;