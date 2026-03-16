import { ChevronDown, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ShopProducts() {
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredId, setHoveredId] = useState(null);
    const products = [
        {
            id: 1,
            name: 'Kaifi Wali',
            price: '399',
            image: '/images/product.png',
            bgColor: 'bg-[#D54A31]'
        },
        {
            id: 2,
            name: 'Kaifi Wali',
            price: '1299',
            image: '/images/product.png',
            bgColor: 'bg-[#FFC446]'
        },
        {
            id: 3,
            name: 'Kaifi Wali',
            price: '699',
            image: '/images/product.png',
            bgColor: 'bg-[#613B38]'
        },
        {
            id: 4,
            name: 'Kaifi Wali',
            price: '399',
            image: '/images/product.png',
            bgColor: 'bg-[#613B38]'
        },
        {
            id: 5,
            name: 'Kaifi Wali',
            price: '1299',
            image: '/images/product.png',
            bgColor: 'bg-[#FFC446]'
        },
        {
            id: 6,
            name: 'Kaifi Wali',
            price: '699',
            image: '/images/product.png',
            bgColor: 'bg-[#D54A31]'
        }
    ];
    return (
        <div className="w-full min-h-screen bg-[#ffffff] py-20 px-4">
  <div className="max-w-7xl mx-auto px-4">
    <div className="mb-16">
      <h2 className="text-4xl lg:text-5xl font-bold text-[#613B38]">Featured</h2>
      <p className="text-[#613B38] text-lg font-medium">A Bridge Between cultures, people and traditions.</p>
    </div>
    {/* Mobile: 2 columns, Desktop: 3 columns */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
      {products.map((product: any) => (
        <div
          key={product.id}
          className="group "
          onMouseEnter={() => setHoveredId(product.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          {/* Product Card with rounded corners */}
          <div
            className={`${product.bgColor} rounded-3xl flex flex-col items-center justify-between p-4 lg:p-8 h-80 lg:h-auto relative overflow-hidden transition-transform duration-300 ${
              hoveredId === product.id ? 'scale-105' : 'scale-100'
            }`}
          >
            {/* Bottle Image - Centered */}
            <div className="flex items-center justify-center flex-1 relative z-10 w-full">
              <img
                src={product.image}
                alt={product.name}
                className="w-32 lg:w-60 h-auto object-contain"
              />
            </div>

            {/* Price and Buy Button - Bottom Row */}
            <div className="w-full flex flex-col lg:flex-row items-center lg:items-end justify-between gap-3 lg:gap-0 relative z-10 mt-4 lg:mt-0">
              {/* Price Section */}
              <div className="text-white ">
                <p className="text-xs font-medium opacity-80">Price</p>
                <p className="text-base lg:text-xl font-bold">Rs {product.price}/-</p>
              </div>

              {/* Buy Button */}
              <Link href='/product'>
              <button className="bg-red-200 cursor-pointer hover:bg-red-300 text-red-600 font-semibold py-2.5 px-4 rounded-full flex items-center gap-1.5 transition-all duration-300 shadow-lg hover:shadow-lg text-sm w-full lg:w-auto justify-center lg:justify-start">
                <ShoppingCart size={16} />
                BUY
              </button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>
    );
}