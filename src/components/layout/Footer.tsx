import Link from "next/link"

export default function Footer(){
    const year = new Date().getFullYear()
    
    return (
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
                {/* Desktop Layout */} 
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
    )
}