'use client';

import { useParallaxCursor } from "@/src/hooks/useParallaxCursor";
import useTypingEffect from "@/src/hooks/useTypingEffect";
import Image from "next/image";
import Link from "next/link"

export default function HomeFooter() {
        const year = new Date().getFullYear()

  const {containerRef, leftOffset, rightOffset} = useParallaxCursor(0.05, -0.8)  
     const FULL_QUOTE = 
         "Blending heritage\n & craft\n to create coffee\n that feels timeless.";
     const displayedText = useTypingEffect(FULL_QUOTE , 50, 550); 
     const lines = displayedText.split('\n');
     return (
        <div>
             <div  ref={containerRef}
             className={`w-full relative py-20 lg:py-40 bg-[#613B38] overflow-hidden h-1/2`}>
                 <div       style={{
           transform: `translate(${leftOffset.x}px, ${leftOffset.y}px)`,
         }}
                 >
                 <Image
                     src='/images/Vector3.png'
                     alt="Abstract left drawing"
                     width={650}
                     height={650}
                     className="absolute left-0 bottom-[-600px]  opacity-80 z-0 hidden lg:block " 
                     priority
                 />
 
                 </div>
                  <Image
                     src='/images/Vector3.png'
                     alt="Abstract left drawing"
                     width={250}
                     height={250} 
                     className="absolute left-[-60px] bottom-0  opacity-80 z-0 lg:hidden " 
                     priority
                 />
                 <div
                 style={{
           transform: `translate(${rightOffset.x}px, ${rightOffset.y}px)`,
         }}
                 >
                 <Image
                     src='/images/Vector2.png'
                     alt="Abstract right drawing"
                     width={450}
                     height={450}
                     className="absolute right-0 bottom-[-390px] opacity-80 z-0 hidden lg:block"
                 />
                 </div>
                  <Image
                     src='/images/Vector2.png'
                     alt="Abstract right drawing"
                     width={150}
                     height={150}
                     className="absolute right-0 bottom-[210px] opacity-80 z-0 lg:hidden "
                 />
                 <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
                     <div className={`text-white font-medium leading-tight text-3xl lg:text-5xl lg:text-6xl tracking-wide min-h-40 lg:min-h-[220px] lg:min-h-[300px]`}>
                         {lines.map((line, index) => (
                             <p key={index} className="my-2" style={{ fontFamily: 'cursive' }}>
                                 {line}
                             </p>
                         ))}
                     </div>
                     
                     <div className="mt-10 mx-auto w-35 h-35">
                         <Image
                             src='/images/Tea.gif'
                             alt="Scroll Down"
                             width={150}
                             height={150}
                         />
                     </div>
                 </div>
             </div>
                    <footer className="w-full border-t border-[#613B38] lg:px-20 lg:py-24 bg-[#613B38] relative overflow-hidden lg:h-110">
            <div className="max-w-7xl mx-auto">
                 {/* Mobile Layout */}
                <div className="lg:hidden flex flex-col gap-8 px-5 py-8">
  {/* Logo */}
  <div className="flex justify-between">
    <img
      src="/images/kaffaway_logo1.png"
      alt="Kaffaway Logo"
      className="w-24 h-auto"
    />
      {/* Tagline */}
  <div className="flex flex-col mt-5">
    <p className="text-xs font-medium text-[#E84F36]" style={{fontFamily: 'Satoshi, sans-serif'}}>
      Because Every Cup Has A Story.
    </p>
    <p className="text-xs font-medium text-[#E84F36]" style={{fontFamily: 'Satoshi, sans-serif'}}>
      Every Sip Carries A Memory.
    </p>
    <p className="text-xs font-medium text-[#E84F36]" style={{fontFamily: 'Satoshi, sans-serif'}}>
      And That Is The Kaffa Way.
    </p>
  </div>
  </div>

        
    <div className="flex justify-between">
  {/* Navigation Links */}
  <nav className="flex flex-col gap-3">
    <Link 
      href="/"
      className="text-base text-[#E84F36] hover:opacity-70 transition-opacity"
      style={{fontFamily: 'Satoshi, sans-serif'}}
    >
      Home
    </Link>
    <Link 
      href="/shop"
      className="text-base text-[#E84F36] hover:opacity-70 transition-opacity"
      style={{fontFamily: 'Satoshi, sans-serif'}}
    >
      Shop
    </Link>
    <Link 
      href="/about"
      className="text-base text-[#E84F36] hover:opacity-70 transition-opacity"
      style={{fontFamily: 'Satoshi, sans-serif'}}
    >
      About Us
    </Link>
    <Link 
      href="/contact"
      className="text-base text-[#E84F36] hover:opacity-70 transition-opacity"
      style={{fontFamily: 'Satoshi, sans-serif'}}
    >
      Contact Us
    </Link>
  </nav>
        <img src="/images/kaffaway.gif" className="w-24 h-auto" alt="" />
    </div>
  {/* Copyright */}
  <p className="text-xs text-[#E84F36] text-center tracking-wide" style={{fontFamily: 'Satoshi, sans-serif'}}>
    &copy; {year} KAFFAWAY COFFEE
  </p>
</div>
                
                <div className="hidden lg:flex justify-between items-start gap-12">
                    
                    {/* Left Section - Logo & Drawing */}
                    <div className=" flex flex-col items-start relative w-1/3">
                        {/* Background Drawing */}
                        <div className="absolute -left-20 bottom-[-190px] z-0 w-96 h-96">
                            <img
                                src="/images/vector.png"
                                alt="abstract drawing"
                                className="w-full h-full object-contain opacity-100 hidden lg:block"
                            />
                        </div>
                        
                        {/* Logo Image */}
                        <div className="z-10 mb-12">
                            <img
                                src="/images/kaffaway_logo1.png"
                                alt="Kaffaway Logo"
                                className="w-56 h-auto absolute -left-5 -bottom-20 "
                            />
                        </div>
                        
                        {/* Copyright */}
                        <div>
                        <p className="absolute flex flex-row gap-3 left-0 bottom-[-250px] text-xs lg:text-sm text-[#E84F36] z-10 tracking-wide" style={{fontFamily: 'Satoshi, sans-serif'}}>
                              <img src="/images/ri_linkedin-fill.png" className="size-10" alt="" />
                              <img src="/images/ri_facebook-fill.png" className="size-10" alt="" />
                              <img src="/images/prime_twitter.png" className="size-10" alt="" />
                        </p>
                        </div>
                    </div>

                    {/* Center Section - Tagline */}
                    <div className="flex flex-col w-1/3 mt-20">
                        <p className="text-2xl  font-medium  text-[#E84F36] text-center" style={{fontFamily: 'Satoshi, sans-serif'}}>
                            Because Every Cup Has A Story.
                        </p>
                        <p className="text-2xl font-medium  text-[#E84F36] text-center" style={{fontFamily: 'Satoshi, sans-serif'}}>
                            Every Sip Carries A Memory.
                        </p>
                        <p className="text-2xl  font-medium  text-[#E84F36] text-center" style={{fontFamily: 'Satoshi, sans-serif'}}>
                            And That Is The Kaffa Way.
                        </p>
                         <p className="absolute mt-49 ms-25 text-xs lg:text-sm text-[#E84F36] z-10 tracking-wide" style={{fontFamily: 'Satoshi, sans-serif'}}>
                            &copy; {year} KAFFAWAY COFFEE
                        </p>
                    </div>

                    {/* Right Section - Navigation + Icon */}
                    <div className="flex flex-col items-end gap-8 w-1/3">
                        {/* Decorative Circle Icon */}
                        <div className="-mt-12 w-24 h-24 rounded-full flex items-center justify-center ">
                            <img
                                src="/images/kaffaway.gif"
                                alt="icon"
                                className="w-24 h-auto "
                            />
                        </div>
                        
                        {/* Navigation Links */}
                        <nav className="flex flex-col gap-5 text-center lg:text-right mt-12">
                            <Link 
                                href="/"
                                className="text-lg text-[#E84F36] hover:opacity-70 transition-opacity"
                                style={{fontFamily: 'Satoshi, sans-serif'}}
                            >
                                Home
                            </Link>
                            <Link 
                                href="/shop"
                                className="text-lg text-[#E84F36] hover:opacity-70 transition-opacity"
                                style={{fontFamily: 'Satoshi, sans-serif'}}
                            >
                                Shop
                            </Link>
                            <Link 
                                href="/about"
                                className="text-lg text-[#E84F36] hover:opacity-70 transition-opacity"
                                style={{fontFamily: 'Satoshi, sans-serif'}}
                            >
                                About Us
                            </Link>
                            <Link 
                                href="/contact"
                                className="text-lg text-[#E84F36] hover:opacity-70 transition-opacity"
                                style={{fontFamily: 'Satoshi, sans-serif'}}
                            >
                                Contact Us
                            </Link>
                        </nav>
                    </div>
                </div>
            </div>
        </footer>
    </div>
     );
 }