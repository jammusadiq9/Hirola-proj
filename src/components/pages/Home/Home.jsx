import React from 'react';

import { Carousel, Features, NewArrival,Navbar} from '../../mainpage';
import StaticBanner from '../../mainpage/static-banner/Static-banner';
import './Home.css';
import NewProduct from '../../mainpage/New product/New-product';
import CategoryBanner from '../../mainpage/Category-banner/Category-banner';
import HotdealProduct from '../../mainpage/Hotdeal-product/Hotdeal';
import ThreeBanner from '../../mainpage/Threebanner/Threebanner';
import TrendingProduct from '../../mainpage/Trending-product/Trending-product';
import Footer from '../../mainpage/Footer/Footer';
const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <Carousel />
      <Features />
      <NewArrival />
      <StaticBanner />
      <NewProduct />
      <CategoryBanner />
      <HotdealProduct />
      <ThreeBanner/>
      <TrendingProduct/>
      <Footer />
    
    </div>
  );
};

export default Home;

