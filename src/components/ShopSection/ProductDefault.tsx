"use client";
import { useState } from 'react';
import { Heart, Share2, ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react';
import { IoClose, IoMenu } from 'react-icons/io5';
import Link from 'next/link';

export default function ProductDefault() {
    const [quantity, setQuantity] = useState(5);
    const [selectedSize, setSelectedSize] = useState('500g');
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    const images = [
        '/images/product.png',
        '/images/Craftsmanship.png'
    ];

    const features = [
        {
            icon: '⚠️',
            title: 'Lorem ipsum dolor sit amet, consectetur',
            description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse'
        },
        {
            icon: '⚠️',
            title: 'Lorem ipsum dolor sit amet, consectetur',
            description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse'
        },
        {
            icon: '⚠️',
            title: 'Lorem ipsum dolor sit amet, consectetur',
            description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse'
        },
        {
            icon: '⚠️',
            title: 'Lorem ipsum dolor sit amet, consectetur',
            description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse'
        }
    ];

    return (
        <div className="min-h-screen bg-[#f5f5f5]">
            {/* Navigation */}
            {/* <nav className="flex justify-between bg-[#613B38] items-center px-4 lg:px-8 py-4"> */}
                {/* Hamburger Menu */}
                {/* <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="lg:hidden flex flex-col gap-1.5 cursor-pointer"
                    aria-label="Toggle menu"
                >
                    <IoMenu className="size-5 text-[#613B38] transition-transform" />
                </button>    */}

                {/* Desktop Menu */}
                {/* <div className="hidden lg:flex gap-8 text-sm  font-medium">
                    <a href="/" className="text-[#FFC74D] font-semibold hover:text-yellow-300 transition-colors duration-300 text-sm">Home</a>
                    <a href="/shop" className="text-[#FFC74D] font-semibold hover:text-yellow-300 transition-colors duration-300 text-sm">Shop</a>
                    <a href="/about" className="text-[#FFC74D] font-semibold hover:text-yellow-300 transition-colors duration-300 text-sm">About us</a>
                    <a href="/contact" className="text-[#FFC74D] font-semibold hover:text-yellow-300 transition-colors duration-300 text-sm">Contact us</a>
                </div> */}

                {/* Logo */}
                {/* <Link href='/'>
                <img src="/images/kaffaway_logo.png" alt="Kaffaway" className="w-20 h-auto lg:w-25" />
                </Link>
            </nav> */}

            {/* Mobile Menu */}
            {/* <div 
        className={`lg:hidden fixed inset-0 z-30 bg-[#613B38] transition-opacity duration-500 ease-out ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      > */}
        {/* Sidebar - Smooth Slide from Left */}
        {/* <nav className={`fixed left-0 top-0 h-full w-64 bg-[#FFEACC] flex flex-col gap-6 p-8 pt-20 z-40 transition-transform duration-500 ease-out
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}> */}
          {/* <button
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
      </div> */}

            {/* Breadcrumb */}
            <div className="lg:ms-32 ms-5  py-3 text-xs lg:text-sm flex gap-2 text-gray-600 overflow-x-auto">
                <Link href='/'><span className="text-[#613B38] hover:underline">Home</span></Link>
                <span>›</span>
                <Link href='/shop'><span className="text-[#613B38] hover:underline">Shop</span></Link>
                <span>›</span>
                <span className="text-[#613B38]">Premium coffee</span>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 lg:py-12">
                <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-12">
                    {/* Left - Product Images */}
                    <div className="space-y-4 mb-8 lg:mb-0">
                        {/* Main Image */}
                        <div className="bg-[#D54A31] rounded-3xl p-8 lg:p-12 aspect-square flex items-center justify-center overflow-hidden">
                            <img
                                src={images[currentImageIndex]}
                                alt="Premium Coffee"
                                className="w-full h-full object-contain"
                            />
                        </div>

                        {/* Thumbnail Navigation */}
                        <div className="flex gap-4 items-center justify-center lg:justify-start">
                            <button
                                onClick={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <div className="flex gap-3">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentImageIndex(idx)}
                                        className={`w-16 h-16 lg:w-20 lg:h-20 rounded-lg overflow-hidden border-2 ${idx === currentImageIndex ? 'border-[#D54A31]' : 'border-gray-200'
                                            }`}
                                    >
                                        <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() => setCurrentImageIndex((currentImageIndex + 1) % images.length)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Right - Product Details */}
                    <div className="space-y-4 lg:space-y-6">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                            <div>
                                <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-1 lg:mb-2">Premium Coffee</h1>
                                <p className="text-gray-500 text-base lg:text-lg">Kaffaway Special</p>
                            </div>
                            <div className="flex items-center gap-2 lg:gap-4">
                                <div className="flex items-center gap-2 bg-red-300/20 px-3 py-1 rounded-full">
                                    <Heart size={20} className="text-red-500 fill-red-500 " />
                                    <span className="text-red-500 font-semibold text-sm lg:text-base">109</span>
                                </div>
                                <button className="text-yellow-300 bg-yellow-50 p-2 lg:px-3 lg:py-1 rounded-full hover:bg-yellow-100">
                                    <Star size={20} />
                                </button>
                                <button className="text-gray-600 bg-gray-200 p-2 lg:px-3 lg:py-1 rounded-full hover:bg-gray-200">
                                    <Share2 size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Price */}
                        <div className='hidden lg:flex '>
                        <div >
                            <span className="text-2xl lg:text-3xl font-bold text-[#613B38]">₹360</span>
                        </div>
                        <div className="flex md:ms-10 lg:ms-10 flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 text-xs lg:text-sm">
                            <div className="flex items-center gap-2 bg-yellow-100 px-3 py-1 rounded-full">
                                <span className="text-yellow-400 ">☆</span>
                                <span className="font-medium text-yellow-400">4.8</span>
                            </div>
                            <span className="text-[#613B38] font-semibold bg-gray-200 px-3 py-1 rounded-full">💬67 Reviews</span>
                        </div>
                        </div>
                        <div className='hidden lg:flex  lg:-mt-3 md:-mt-3'>
                            <span className="text-lg lg:-mt-1 md:-mt-1 lg:text-xl text-gray-400 line-through">₹450</span> 
                            <span className="text-green-600 lg:-mt-1 md:-mt-1 font-medium md:ms-18 lg:ms-18">93% <span className='text-gray-400'>of buyers have recommended this</span> </span>
                        </div>
                         <div className='lg:hidden flex items-center gap-3'>
                            <span className="text-2xl lg:text-3xl font-bold text-[#613B38]">₹360</span>
                            <div className="flex items-center gap-2 bg-yellow-100 px-3 py-1 rounded-full">
                                <span className="text-yellow-400 ">☆</span>
                                <span className="font-medium text-yellow-400">4.8</span>
                            </div>
                        </div>

                        <div className='flex items-center gap-2'>
                            <span className="text-lg lg:text-xl text-gray-400 line-through">₹450</span>
                            <span className="text-[#613B38] font-semibold bg-gray-200 px-3 py-1 rounded-full text-sm">💬67 Reviews</span>
                        </div>

                        <div>
                            <span className="text-green-600 font-medium">93% </span>
                            <span className='text-gray-400'>of buyers have recommended this</span>
                        </div>

                        {/* Rating and Reviews */}
                        

                        {/* Quantity Selection */}
                        <div className="space-y-3 lg:mt-10">
                            <p className="text-gray-500  font-medium text-sm">Quantity</p>
                            <div className="flex gap-2 lg:gap-2 ">
                                {['500g', '1000g'].map(size => (
                                    <label key={size} className="flex items-center gap-2 lg:gap-2 cursor-pointer bg-gray-200 rounded-2xl px-3 py-1 lg:px-4 lg:py-2">
                                        <input
                                            type="radio"
                                            name="size"
                                            value={size}
                                            checked={selectedSize === size}
                                            onChange={(e) => setSelectedSize(e.target.value)}
                                            className="w-4 h-4 lg:w-5 lg:h-5   accent-[#613B38]"
                                        />
                                        <span className="text-[#613B38] font-medium text-sm lg:text-base">{size}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <hr className='lg:mt-15 w-full text-[#613B38] font-bold' />

                        {/* Quantity and Buy Button */}
                        <div className="flex flex-col lg:flex-row  lg:items-center gap-3 lg:gap-4 lg:mt-18">
                            <div className="flex justify-between  bg-gray-200 rounded-full px-4">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-2 px-3 :py-3 text-[#613B38]  font-semibold text-lg cursor-pointer"
                                >
                                    −
                                </button>
                                <span className="px-3 py-3 text-[#613B38] font-bold text-lg">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="px-3 py-3 text-[#613B38] font-semibold text-lg cursor-pointer"
                                >
                                    +
                                </button>
                            </div>
                            <button className="flex-1 lg:flex-none  bg-[#613B38] text-white px-5 lg:px-9 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#4a2a27] transition">
                                <ShoppingCart size={20} />
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mt-12 lg:mt-20">
                    {features.map((feature, idx) => (
                        <div key={idx} className="p-4 lg:p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
                            <div className="flex items-start gap-3 lg:gap-4">
                                <div className="text-2xl shrink-0">{feature.icon}</div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900 text-xs lg:text-sm mb-2">{feature.title}</h3>
                                    <p className="text-gray-600 text-xs">{feature.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}