import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../mainpage';
import ShopNavbar from '../pages/Shop/NavbarSop/Navbar-sop';
import TopNav from '../pages/Shop/Topbar/Topbar';
import HeaderTop from '../pages/Shop/Header-top/Header-top';
import ShopBanner from '../pages/Shop/Shop-banner/Shop-banner';


import './MainLayout.css';

const MainLayout = () => {
  const location = useLocation(); // current URL

  // Static pages banner
  const bannerData = {
    "/": {
      title: "Home",
      breadcrumbs: [{ name: "Home" }],
    },
    "/shop": {
      title: "Shop",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Shop" }],
    },
    "/blog": {
      title: "Blog",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Blog" }],
    },
    "/about": {
      title: "About",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "About" }],
    },
    "/contact": {
      title: "Contact Us",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Contact Us" }],
    },
    "/my-account": {
      title: "My Account",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Myaccount" }],
    },
    "/login": {
      title: "Login",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Login" }],
    },
    "/wishlist": {
      title: "Wishlist",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Wishlist" }],
    },
    "/cart": {
      title: "Cart",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Cart" }],
    },
    "/checkout": {
      title: "Checkout",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "Checkout" }],
    },
    "/404": {
      title: "404",
      breadcrumbs: [{ name: "Home", link: "/" }, { name: "404" }],
    }
  };

  // Dynamic route detection for blog details
  let currentBanner;
  if (location.pathname.startsWith("/blog/")) {
    currentBanner = {
      title: "Blog Details",
      breadcrumbs: [
        { name: "Home", link: "/" },
        { name: "Blog", link: "/blog" },
        { name: "Details" }
      ],
    };
  } else {
    currentBanner = bannerData[location.pathname] || {
      title: "Page",
      breadcrumbs: [{ name: "Home", link: "/" }],
    };
  }

  return (
    <div className="main-layout">
      <HeaderTop />
      <TopNav />
      <ShopNavbar />

      <ShopBanner
        title={currentBanner.title}
        breadcrumbs={currentBanner.breadcrumbs}
      />

      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;