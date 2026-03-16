import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { IoClose, IoMenu } from 'react-icons/io5';

export default function ContactHeader() {
  const [forlgata, setForlgata] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About us', href: '/about' },
    { label: 'Contact us', href: '/contact' }
  ];
const [menuOpen, setMenuOpen] = useState(false);  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForlgata(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', forlgata);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image */}
       <video
              src='/images/Cafe.mp4'
              className="absolute inset-0 w-full h-full object-cover z-0"
              autoPlay
              loop
              muted
            />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Yellow Circle - Responsive */}
      <div className="absolute -right-20  lg:-right-1 -top-32 lg:-top-60 w-96 h-96 lg:w-[700px] lg:h-[700px] flex items-center justify-center z-10">
        <img 
          src="/images/about.png" 
          alt="Header Circle"
          className="w-full h-full object-contain absolute"
        />
        {/* Title and Subtitle inside Circle */}
        <div className="relative z-10 text-right max-w-xs lg:max-w-sm">
          <h1 
            className="text-2xl  lg:text-4xl font-bold text-[#613B38] mb-2 leading-tight"
            style={{fontFamily: '"Satoshi", sans-serif'}}
          >
            Let's Talk
          </h1>
          <p 
            className="text-xs lg:text-base font-medium text-[#613B38]"
            style={{fontFamily: '"Satoshi", sans-serif'}}
          >
            Over a coffee
          </p>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 right-0 z-40 px-4 lg:px-8 py-4 lg:py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
           <button 
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="lg:hidden flex flex-col gap-1.5 cursor-pointer"
                            aria-label="Toggle menu"
                          >
                            <IoMenu className="size-5 text-white transition-transform" />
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

        </div>
      </nav>

      {/* Main Content Container - Responsive */}
      <div className="relative lg:mt-52 mt-32  z-0 w-full min-h-screen flex items-center justify-center px-4 lg:px-8 py-12 lg:py-16">
        <div className="w-full max-w-6xl bg-[#613B38] rounded-2xl lg:rounded-3xl p-6  lg:p-12">
          
          {/* Flex direction changes on mobile */}
          <div className="flex flex-col lg:flex-row gap-6  lg:gap-12 items-stretch">
              <div className="absolute left-[70] bottom-[60px]  w-2/5 h-auto ">
                            <img
                                src="/images/Kaffa.png"
                                alt="abstract drawing"
                                className="w-full h-full object-contain hidden lg:block"
                            />
                        </div>
            {/* Left Side - Contact Info */}
            <div className="flex-1 text-white">
              <h1 className="text-2xl  lg:text-4xl font-bold mb-4 lg:mb-8">Contact us</h1>
              
              <p className="text-xs  lg:text-lg leading-relaxed mb-6 lg:mb-8 ">
                Let's talk about the journey of <br /> coffee beans from Kaffa to <br /> Wayanad & Business.
              </p>

              {/* Contact Info Section */}
              <div className="space-y-4 lg:space-y-6">
                <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">Contact info</h3>
                
                {/* Email */}
                <div className="flex items-start gap-3 lg:gap-4">
                  <Mail size={18} className="mt-1 shrink-0 lg:w-5 lg:h-5" />
                  <span className="text-xs lg:text-sm">enquiries@kaffaway.com</span>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 lg:gap-4">
                  <Phone size={18} className="mt-1 shrink-0 lg:w-5 lg:h-5" />
                  <span className="text-xs lg:text-sm">+91 1234567890</span>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3 lg:gap-4">
                  <MapPin size={18} className="mt-1 shrink-0 lg:w-5 lg:h-5" />
                  <span className="text-xs lg:text-sm">Wayanad, Kerala</span>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="flex-1 bg-[#E8D5C4] rounded-xl  lg:rounded-3xl p-6 lg:p-8">
              <div>
                <h2 className="text-xl lg:text-2xl font-bold text-[#613B38] mb-1 lg:mb-2">Let's Talk</h2>
                <p className="text-xs lg:text-sm text-[#613B38] mb-4 lg:mb-6">Over a kaffaway coffee!</p>

                <form onSubmit={handleSubmit} className="space-y-3 lg:space-y-4">
                  {/* Name Input */}
                  <div>
                    <label className="text-xs lg:text-sm md:test-sm text-[#613B38] font-medium">What's your name?*</label>
                    <input
                      type="text"
                      name="name"
                      value={forlgata.name}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-b-2 border-[#613B38] py-2 text-[#613B38] placeholder-[#613B38]/50 focus:outline-none focus:border-[#8B5A56] transition-colors text-xs lg:text-sm"
                      placeholder=""
                      required
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="text-xs lg:text-sm md:test-sm text-[#613B38] font-medium">What's your phone number?*</label>
                    <input
                      type="tel"
                      name="phone"
                      value={forlgata.phone}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-b-2 border-[#613B38] py-2 text-[#613B38] placeholder-[#613B38]/50 focus:outline-none focus:border-[#8B5A56] transition-colors text-xs lg:text-sm"
                      placeholder="Please enter a valid phone number."
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="text-xs lg:text-sm md:test-sm text-[#613B38] font-medium">What's your email?*</label>
                    <input
                      type="email"
                      name="email"
                      value={forlgata.email}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-b-2 border-[#613B38] py-2 text-[#613B38] placeholder-[#613B38]/50 focus:outline-none focus:border-[#8B5A56] transition-colors text-xs lg:text-sm"
                      placeholder=""
                      required
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="text-xs lg:text-sm md:test-sm text-[#613B38] font-medium">Describe your interest</label>
                    <textarea
                      name="message"
                      value={forlgata.message}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full bg-transparent border-b-2 border-[#613B38] py-2 text-[#613B38] placeholder-[#613B38]/50 focus:outline-none focus:border-[#8B5A56] transition-colors text-xs lg:text-sm resize-none"
                      placeholder=""
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 lg:pt-4">
                    <button
                      type="submit"
                      className="w-full bg-[#613B38] hover:bg-[#8B5A56] text-white font-semibold py-2 lg:py-3 rounded-full transition-colors duration-300 text-xs lg:text-sm"
                    >
                      Send
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}