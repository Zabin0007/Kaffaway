import { image } from "framer-motion/client";
import { ShoppingBag, Store } from "lucide-react"

export default function LookBook ({
  img1,
  img2,
  img3,
  img4,
  bg1,
  bg2,
  bg3,
  bg4
}:{
  img1: string, 
  img2: string, 
  img3: string, 
  img4: string,
  bg1: string, 
  bg2: string, 
  bg3: string,  
  bg4: string
}){
    return(
    <div className="w-full py-20 px-4 bg-[#FFEACC]">
        <div className="max-w-7xl mx-auto text-center mb-5">
            <h1 className="text-[#613B38] font-bold text-base lg:text-2xl" style={{fontFamily:'"Satoshi",san-serif'}}>Trace The Journey. Tast the Legacy</h1>
            <p className="text-[#613B38] font-medium text-xs lg:text-lg" style={{fontFamily:'"Satoshi",san-serif'}}>Explore our handcrafted blends and experience the story in every cup</p>
        </div>
           <div className="lg:hidden grid grid-cols-2 gap-4 px-2">
        {/* Mobile Card 1 */}
        <div className="h-80">
          <div className={`h-full ${bg1} rounded-3xl overflow-hidden shadow-lg relative group cursor-pointer`}>
            <img
              src={img1}
              alt="Coffee Bag"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white hover:bg-gray-100 text-[#D97760] px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg text-xs lg:text-sm">
              <ShoppingBag size={16} />
              BUY
            </button>
          </div>
        </div>

        {/* Mobile Card 2 */}
        <div className="h-80">
          <div className={`h-full ${bg2} rounded-3xl overflow-hidden shadow-lg relative group cursor-pointer`}>
            <img
              src={img2}
              alt="Coffee Cup"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white hover:bg-gray-100 text-[#D97760] px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg text-xs lg:text-sm">
              <ShoppingBag size={16} />
              BUY
            </button>
          </div>
        </div>

        {/* Mobile Card 3 */}
        <div className="h-80">
          <div className={`h-full ${bg3} rounded-3xl overflow-hidden shadow-lg relative group cursor-pointer`}>
            <img
              src={img3}
              alt="Coffee Product"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white hover:bg-gray-100 text-[#D97760] px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg text-xs lg:text-sm">
              <ShoppingBag size={16} />
              BUY
            </button>
          </div>
        </div>

        {/* Mobile Card 4 - Visit Store */}
        <div className="h-80">
          <div className={`h-full ${bg4} rounded-3xl overflow-hidden shadow-lg relative group cursor-pointer`}>
            <img
              src={img4}
              alt="Coffee Product"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white hover:bg-gray-100 text-[#D97760] px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg text-xs lg:text-sm">
              <ShoppingBag size={16} />
              BUY
            </button>
          </div>
        </div>
      </div>
          <div className="hidden lg:grid  gap-6 p-5 mx-5" style={{gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "300px 300px"}}>
        
        {/* Left - Large Card (Row 1-2, Col 1) */}
        <div className=" row-span-2">
          <div className={`${bg1} h-full rounded-3xl shadow-lg relative group cursor-pointer flex items-center justify-center overflow-hidden`}>
            <img 
              src={img1}
              alt="Coffee Product" 
              className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white hover:bg-gray-100 text-[#D97760] px-6 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg">
              <ShoppingBag size={18} />
              BUY
            </button>
          </div>
        </div>

        {/* Top Right 1 (Row 1, Col 2) */}
        <div >
          <div className={`${bg2} h-full rounded-3xl shadow-lg relative group cursor-pointer flex items-center justify-center overflow-hidden`}>
            <img 
              src={img2}
              alt="Coffee Product" 
              className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-4 right-6 bg-white hover:bg-gray-100 text-[#D97760] px-5 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg">
              <ShoppingBag size={16} />
              BUY
            </button>
          </div>
        </div>

        {/* Top Right 2 (Row 1, Col 3-4) */}
        <div>
          <div className={`${bg3} h-full rounded-3xl shadow-lg relative group cursor-pointer flex items-center justify-center overflow-hidden`}>
            <img 
              src={img3}
              alt="Coffee Product" 
              className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-4 right-6 bg-white hover:bg-gray-100 text-[#D97760] px-5 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg">
              <ShoppingBag size={16} />
              BUY
            </button>
          </div>
        </div>

        {/* Bottom - Large Card (Row 2, Col 2-4) */}
        <div className="col-span-2">
          <div className={`${bg4} h-full rounded-3xl shadow-lg relative group cursor-pointer flex items-center justify-center overflow-hidden`}>
            <img 
              src={img4} 
              alt="Coffee Product" 
              className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <button className="absolute bottom-6 right-6 bg-white hover:bg-gray-100 text-[#D97760] px-6 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-lg">
              <ShoppingBag size={18} />
              BUY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}