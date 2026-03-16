export interface CoffeeProduct {
  id: string;
  name: string;
  image: string; // Path to the product image
  bgColor: string; // Tailwind class or hex for background
  variant?: string; // e.g., "Ethiopian Coffee", "Cinnamon Blend"
  price?: number; // Optional price for display
}

export const mockProducts: CoffeeProduct[] = [
  {
    id: 'ethiopian',
    name: 'Ethiopian Coffee',
    image: '/images/coffee_product_ethiopian.png', // Assuming image paths
    bgColor: 'bg-[#C13B2E]', // Reddish brown
    variant: 'Ethiopian Coffee',
  },
  {
    id: 'cinnamon-small-1',
    name: 'Cinnamon Blend',
    image: '/images/coffee_product_cinnamon.png',
    bgColor: 'bg-[#A28F3D]', // Mustard yellow
    variant: 'Cinnamon Blend',
  },
  {
    id: 'cinnamon-small-2',
    name: 'Cinnamon Blend',
    image: '/images/coffee_product_cinnamon.png',
    bgColor: 'bg-[#613B38]', // Dark brown
    variant: 'Cinnamon Blend',
  },
  {
    id: 'ethiopian-small',
    name: 'Ethiopian Coffee',
    image: '/images/coffee_product_ethiopian_small.png', // Or re-use the same image, scaled
    bgColor: 'bg-white', // White background
    variant: 'Ethiopian Coffee',
  },
];