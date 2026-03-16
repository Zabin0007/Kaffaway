"use client";

import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import ShopProducts from "@/src/components/ShopSection/Shop";

export default function Shop() {
    return (
        <div>
            <Header 
                height="h-[400px]"
                video="/images/Craft.mp4"
                title="Shop"
                subtitle="Back to the roots. Forward with purpose."
            />
            <ShopProducts/>
            <Footer/>
        </div>
    );
}