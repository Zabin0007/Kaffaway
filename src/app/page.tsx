"use client"

import Image from "next/image";
import Quote from "../components/HomeSections/Quote";
import LookBook from "../components/HomeSections/LookBook";
import { useRef } from "react";
import VideoSectionSlider from "../components/HomeSections/VideoSectionSlider";
import HeroSection from "../components/HomeSections/HeroSection";
import HomeFooter from "../components/HomeSections/HomeFooter";
import ShopProducts from "../components/HomeSections/ShopProducts";

export default function Home() {
  const productRef = useRef<HTMLDivElement>(null)
  const handleScrollToProducts = () => {
    productRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
   <div>
      <HeroSection/>
      <VideoSectionSlider />
      {/* <div ref={productRef}> */}
        <ShopProducts/>
      {/* </div> */}
      <HomeFooter/>
   </div>
  );
}
