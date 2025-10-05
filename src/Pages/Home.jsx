import React from 'react';
import Features from '../Components/Features';
import Hero from '../Components/Hero';
import Products from '../Components/Products';
import InstagramSection from '../Components/InstagramSection';

const Home = () => {
     return (
          <>
          <Hero></Hero>
          <Features></Features>
          <Products></Products>
          <InstagramSection></InstagramSection>
               
          </>
     );
};

export default Home;