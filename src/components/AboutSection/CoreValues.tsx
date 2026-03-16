import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function CoreValues() {
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const lastScrollY = useRef(0);
  const values = [
    {
      id: 1,
      title: 'Sustainability',
      image: '/images/Sustainibility.png',
      video: '/images/connection.mp4'
    },
    {
      id: 2,
      title: 'Craftsmanship',
      image: '/images/Craftsmanship.png',
      video: '/images/vision.mp4'
    },
    {
      id: 3,
      title: 'Authenticity',
      image: '/images/Authenticity.png',
      video: '/images/mission.mp4'
    },
    {
      id: 4,
      title: 'Connection',
      image: '/images/Connection1.png',
      video: '/images/Orgin.mp4'
    },
    {
      id: 5,
      title: 'Heritage',
      image: '/images/Heritage.png',
      video: '/images/Philosophy.mp4'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const windowHeight = window.innerHeight;
        const currentScrollY = window.scrollY;
        const isScrollingDown = currentScrollY > lastScrollY.current;
        lastScrollY.current = currentScrollY

        const isInViewport = rect.top < windowHeight && rect.bottom > 0;

        if (isScrollingDown && isInViewport) {
          setIsExpanded(true)
        }
        else if (!isScrollingDown && isInViewport) {
          setIsExpanded(false)
        }
      }
    }
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, []);

  const getCardPosition = (index: any) => {
    if (!isExpanded) {
      const rotations = ['rotate-12', '-rotate-10', 'rotate-8', '-rotate-12', 'rotate-10'];
      return `translate-x-0 translate-y-0 scale-100 ${rotations[index]}`;
    }

    switch (index) {
      case 0:
        return '-translate-x-25 translate-y-15   lg:-translate-x-130 lg:translate-y-45  -rotate-12';
      case 1:
        return '-translate-x-15 translate-y-5 lg:-translate-x-65 lg:translate-y-20  -rotate-7';
      case 2:
        return 'translate-x-0 translate-y-0 lg:translate-x-0 lg:-translate-y-0  rotate-0';
      case 3:
        return 'translate-x-15 translate-y-5 lg:translate-x-130 lg:translate-y-45  rotate-12';
      case 4:
        return 'translate-x-25 translate-y-15 lg:translate-x-65 lg:translate-y-20  rotate-7';
      default:
        return 'translate-x-0 translate-y-0';
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#ffffff] flex flex-col items-center justify-center py-20 px-4">
      {/* Header */}
      <div className="text-center lg:mb-16">
        <h2
          className="text-4xl lg:text-5xl font-bold text-[#613B38] mb-2"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          Our Core Values
        </h2>
        <p
          className="text-[#613B38] text-lg font-medium"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          What We Stand For
        </p>

      </div>

      {/* Interactive Cards Container */}
      <div ref={containerRef} className="relative w-full h-screen max-h-80 lg:max-h-130 flex items-center justify-center  lg:mt-5">
        {values.map((value, index) => (
          <img
            key={value.id}
            src={value.image}
            alt={value.title}
            onClick={() => setSelectedCard(index)}
            className={`absolute w-24 md:45 lg:w-72 h-auto cursor-pointer transform transition-all duration-1200 ease-out  rounded-4xl ${getCardPosition(index)
              }`}
          />
        ))}
      </div>


      {/* Info Text */}
      <div className="text-center lg:mt-12 lg:mb-20">
        <p
          className="text-[#613B38] font-medium"
          style={{ fontFamily: '"Satoshi", sans-serif' }}
        >
          <img src="/images/Logo2.png" className='size-16' alt="" />
        </p>
      </div>

      {/* Vision Container */}
      <div className="relative w-full mt-20">
        {/* Main Vision Container */}
        <div className="relative mx-4 lg:mx-12  rounded-4xl overflow-hidden shadow-2xl">
          {/* Video Background */}
          <video
            src="/images/vision.mp4"
            className="absolute inset-0 w-full h-full object-cover z-0"
            autoPlay
            loop
            muted
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60 z-1" />

          {/* Content */}
          <div className="relative z-10 px-8 lg:px-26  py-16 lg:py-20">
            <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8 ">
              {/* Left side - Title */}
              <div className="lg:w-auto mb-6 lg:mb-0 " style={{fontFamily:'Mortan'}}>
                <h2 className="text-5xl lg:text-6xl  font-bold text-white">
                  VISION
                </h2>
              </div>

              {/* Right side - Description */}
              <div className="lg:flex-1">
                <p
                  className="text-white text-lg lg:ms-12 lg:text-xl font-light"
                  style={{ fontFamily: 'cursive' }}
                >
                  To reconnect the world with the true spirit of coffee as a bridge between cultures, a symbol of heritage, and a moment of meaning in daily life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative w-full mt-20">
        {/* Main Vision Container */}
        <div className="relative mx-4 lg:mx-12  rounded-4xl overflow-hidden shadow-2xl">
          {/* Video Background */}
          <video
            src="/images/mission.mp4"
            className="absolute inset-0 w-full h-full object-cover z-0"
            autoPlay
            loop
            muted
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40 z-1" />

          {/* Content */}
          <div className="relative z-10 px-8 lg:px-26  py-16 lg:py-20">
            <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8 ">
              {/* Left side - Title */}
              <div className="lg:w-auto mb-6 lg:mb-0" style={{fontFamily:'Mortan'}}>
                <h2 className="text-5xl lg:text-6xl  font-bold text-white">
                  MISSION
                </h2>
              </div>

              {/* Right side - Description */}
              <div className="lg:flex-1">
                <p
                  className="text-white text-lg lg:text-xl   font-light"
                  style={{ fontFamily: 'cursive' }}
                >
                  To brew connections between lands, hands,
                  and hearts through coffee that tells a story
                  worth sharing.              </p>
              </div>
            </div>
          </div>
        </div>
      </div>
     {selectedCard !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl rounded-3xl overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => setSelectedCard(null)}
              className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full z-10 transition"
            >
              <X size={24} className="text-[#613B38]" />
            </button>

            {/* Video Player */}
            <video
              key={selectedCard}
              src={values[selectedCard]?.video}
              className="w-full h-full rounded-3xl"
              autoPlay
              controls
              muted={false}
            />

            {/* Card Title and Logo */}
            <div className="absolute bottom-0 left-0 right-0  p-6 z-10 rounded-b-3xl">
              <div className="flex items-center justify-between">
                <h3 className="text-white text-base lg:text-2xl font-medium lg:font-bold">
                  {values[selectedCard]?.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}