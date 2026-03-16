'use client';
import { IoClose, IoMenu } from "react-icons/io5";
import { useParallaxCursor } from '@/src/hooks/useParallaxCursor';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const {containerRef, leftOffset, rightOffset} = useParallaxCursor(0.05, -0.8)
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted,setMounted] = useState(false);
  useEffect(() => {
    const isFirstLoad = !sessionStorage.getItem('hasVisitedBefore');
    if(isFirstLoad){
    sessionStorage.setItem('hasVisitedBefore', 'true');
    const timer = setTimeout(() => setMounted(true), 2950);
    return () => clearTimeout(timer);
    } else {
      setMounted(true);
    }
  }, []);

  return (
    <div 
    ref={containerRef}
    className="relative w-full min-h-screen bg-[#FFEACC] overflow-hidden">
      
      {/* Header/Navigation */}
      <header className={`
          relative z-20 flex items-center justify-between px-4 py-4 lg:px-8 lg:py-6
          transition-opacity duration-1500 ease-out
          ${mounted ? "opacity-100" : "opacity-0"}
        `}>
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden flex flex-col gap-1.5 cursor-pointer"
          aria-label="Toggle menu"
        >
          <IoMenu className="size-5 text-[#5B3734] transition-transform" />
        </button>
        {/* Navigation Links */}
        <nav className="hidden lg:flex gap-8 text-[#5B3734] font-medium">
          <a href="#" className="hover:text-yellow-600 transition">Home</a>
          <Link href="/shop" className="hover:text-yellow-600 transition">Shop</Link>
          <Link href="/about" className="hover:text-yellow-600 transition">About Us</Link>
          <Link href="/contact" className="hover:text-yellow-600 transition">Contact Us</Link>
        </nav>

        {/* Logo */}
        <div className={`
            hidden lg:block absolute left-1/2 -translate-x-1/2
            transition-opacity duration-1500 ease-out delay-300
            ${mounted ? "opacity-100" : "opacity-0"}
          `}>
          <div className="flex flex-col items-center">
            <Image 
              src="/images/kaffaway_logo.png" 
              alt="Kaffaway Logo" 
              width={164} 
              height={164}
              className=" mt-28 "
            />
          </div>
        </div>

        {/* Mobile Shop Button */}
         <div className="flex lg:hidden">
          <Link href='/shop'>
            <button className="flex items-center gap-2 px-3 py-1 bg-white border-2 cursor-pointer border-[#613B38] rounded-full font-semibold hover:bg-gray-50 transition text-sm">
              <img src="/images/Coffee.png" className='size-4' alt="" />
              <span className="text-xs text-[#5B3734]">Shop Now</span>
            </button>
          </Link>
        </div>

        {/* Desktop Shop Button */}
        <div className="hidden lg:flex">
          <Link href='/shop'>
            <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 cursor-pointer border-[#613B38] text-[#613B38] rounded-full font-semibold hover:bg-gray-50 transition shadow-lg">
              <img src="/images/Coffee.png" className='size-5' alt="" />
              Shop Now
            </button>
          </Link>
        </div>
      </header>

      {/* Mobile Menu Overlay - Smooth Fade */}
      <div 
        className={`lg:hidden fixed inset-0 z-30 bg-[#613B38] transition-opacity duration-500 ease-out ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        {/* Sidebar - Smooth Slide from Left */}
        <nav className={`fixed left-0 top-0 h-full w-64 bg-[#FFEACC] flex flex-col gap-6 p-8 pt-20 z-40 transition-transform duration-500 ease-out
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}>
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-[#5B3734] hover:opacity-70 transition"
            aria-label="Close menu">
              <IoClose className="size-5 text-[#5B3734] transition-transform"/>
          </button>
          <div className="flex justify-center">
          <img src="/images/kaffaway_logo.png" className="size-15" alt="" />
          </div>
          <a href="#" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>Home</a>
          <Link href="/shop" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link href="/about" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link href="/contact" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        </nav>
      </div>

      {/* Main Content */}
      <div 
     className={`
          relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-8
          transition-opacity duration-1500 ease-out delay-400
          ${mounted ? "opacity-100" : "opacity-0"}`}
          >
          {/* mobile logo */}
         <div className="lg:hidden mb-8 mt-0">
          <Image 
            src="/images/kaffaway_logo.png" 
            alt="Kaffaway Logo" 
            width={150} 
            height={150}
          />
        </div>
        {/* Main Heading */}
        <h1 className={`text-2xl lg:text-7xl font-medium  text-center text-[#613B38] leading-tight lg:leading-none mb-6 max-w-4xl  transition-transform duration-1500 ease-out
            ${mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
             style={{fontFamily:'"LEMON MILK",san-serif'}}>
          FROM THE <span className='font-bold'>BIRTHPLACE</span><br />TO THE<span className='font-bold'> HILLS</span> 
        </h1>

        {/* Subheading */}
        <p className={`
            text-base lg:text-2xl text-[#613B38] tracking-[0.2rem] lg:tracking-[1rem] mb-12 font-light
            transition-transform duration-1500 ease-out delay-500
            ${mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
          `}>
          THE JOURNEY OF COFFEE
        </p>

        {/* Explore Button */}
          <Link href='/shop'>
        <button className={`flex cursor-pointer items-center gap-3 px-6 py-3 lg:px-8 lg:py-4 bg-[#613B38] text-white rounded-full font-semibold shadow-xl 
           transition-transform duration-1500 ease-out delay-600
              ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}
          `}>
          <div className="w-5 h-5  rounded flex items-center justify-center">
                <img src="/images/Coffee.png" alt="" />
          </div>
          Explore the Journey
        </button>
        </Link>
      </div>

      {/* Decorative Elements - Left Bottom */}
    <div 
  className={`hidden lg:block absolute left-0 bottom-0 z-0 transition-transform duration-1500 ease-out
    ${mounted ? "translate-x-0 opacity-100" : "-translate-x-[400px] opacity-0"}
  `}
>
  <Image 
    src="/images/vector4.png" 
    alt="Left decoration" 
    width={350} 
    height={400}
    className="opacity-80"
    style={{
      transform: `translate(${leftOffset.x}px,${leftOffset.y}px)`,
    }}
  />
</div>

{/* Decorative Elements - Right Top - Comes from RIGHT */}
<div 
  className={`hidden lg:block absolute right-0 top-0 z-0 transition-transform duration-1500 ease-out
    ${mounted ? "translate-x-0 opacity-100" : "translate-x-[400px] opacity-0"}
  `}
>
  <Image 
    src="/images/vector5.png" 
    alt="Right decoration" 
    width={350} 
    height={450}
    className="opacity-80"
    style={{
      transform: `translate(${rightOffset.x}px,${rightOffset.y}px)`,
    }}
  />
</div>

    </div>
  );
}