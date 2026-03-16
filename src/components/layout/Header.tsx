"use client"

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { IoClose, IoMenu } from 'react-icons/io5';

export default function Header({ 
  height,
  video,
  title,
  subtitle,
  cardImage,
  content
}: {
  height:string,
  video: string;
  title: string;
  subtitle: string;
  cardImage?:string ;
  content?:string
}) {


  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About us', href: '/about' },
    { label: 'Contact us', href: '/contact' }
  ];
    const [menuOpen, setMenuOpen] = useState(false);

  return (
     <div className={`relative w-full ${height} overflow-hidden`}>
      {/* Background Image */}
      <video
              src={video}
              className="absolute inset-0 w-full h-full object-cover z-0"
              autoPlay
              loop
              muted
            />

      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 right-0 z-40 px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Desktop Navigation */}
        <button 
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="lg:hidden flex flex-col gap-1.5 cursor-pointer"
                  aria-label="Toggle menu"
                >
                  <IoMenu className="size-5  text-white transition-transform " />
                </button>
          <div className="hidden lg:flex gap-6 mt-4"> 
            <Link href='/'>
              <img src="/images/Logo2.png" className='w-15 h-auto -mt-5' alt="" />
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[#FFC74D] font-semibold hover:text-yellow-300 transition-colors duration-300 text-sm"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
        </div>

        {/* Mobile Navigation */}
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
          <a href="/" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>Home</a>
          <Link href="/shop" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link href="/about" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link href="/contact" className="text-[#5B3734] font-medium text-lg hover:text-yellow-600 transition" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        </nav>
      </div>

      </nav>

      {/* Main Content Layout */}
      <div className="absolute inset-0 flex items-stretch justify-between">
        {/* Left Side - Card Image */}
        {cardImage && (
          <div className="absolute left-30 bottom-15  lg:left-75 lg:bottom-50 flex items-center justify-center mt-18">
              <img 
                src={cardImage} 
                alt="Content Card"
                className="w-32 lg:w-62 lg:h-auto object-cover rounded-2xl"
                style={{transform:'rotate(-15deg)'}}
              />
          </div>
        )}

     {/* <div className="w-2/3 relative flex flex-col"> */}
          {/* Circle Image - Header Section */}
          <div className="hidden lg:flex absolute -right-1 -top-60 w-[700px] h-[700px]  items-center justify-center">
            <img 
              src="/images/about.png" 
              alt="Header Circle"
              className="w-full h-full object-contain absolute"
            />
            {/* Title and Subtitle inside Circle */}
            <div className="relative z-10 text-right lg:max-w-sm">
              <h1 
                className="text-[#613B38] font-bold lg:text-4xl mb-2 -mt-15 leading-tight"
                style={{fontFamily: '"Satoshi", sans-serif'}}
              >
                {title}
              </h1>
              <p 
                className="text-[#613B38] font-medium text-base"
                style={{fontFamily: '"Satoshi", sans-serif'}}
              >
                {subtitle}
              </p>
            </div>
          </div>
          {/* //mobile screen */}
           <div className="lg:hidden absolute -right-1 -top-29 w-80 h-80 flex items-center justify-center">
    <img 
      src="/images/about.png" 
      alt="Header Circle"
      className="w-full h-full object-contain absolute"
    />
    {/* Title and Subtitle inside Circle */}
    <div className="relative z-10 text-right max-w-xs px-4">
      <h1 
        className="text-[#613B38] font-bold text-2xl -mt-3 leading-tight"
        style={{fontFamily: '"Satoshi", sans-serif'}}
      >
        {title}
      </h1>
      <p 
        className="text-[#613B38] font-medium text-xs "
        style={{fontFamily: '"Satoshi", sans-serif'}}
      >
        {subtitle}
      </p>
    </div>
  </div>
          {/* Content Below Circle */}
          {content && (
            <div className="absolute hidden lg:flex bottom-40 right-0 w-1/2 pr-8 text-white z-20">
              <div 
                className="text-xl leading-relaxed text-justify"
                style={{fontFamily: '"Satoshi", sans-serif'}}
                dangerouslySetInnerHTML={{ __html: content }}
              />
            </div>
          )}
          {/* //mobile screen */}
            {content && (
            <div className="absolute px-5 lg:hidden top-52 text-white z-20">
              <div 
                className="text-base md:text-xl leading-relaxed text-justify"
                style={{fontFamily: '"Satoshi", sans-serif'}}
                dangerouslySetInnerHTML={{ __html: content }}
              />
            </div>
          )}
        </div>
      </div>
    // </div>
  );
}