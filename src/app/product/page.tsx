
import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import ProductDefault from "@/src/components/ShopSection/ProductDefault";

export default function product (){
    return(
        <div>
            <Header
                height="h-[240px]"
                video="/images/Craft.mp4"
                title="Checkout"
                subtitle="Your Perfect Brew is just a step away"
            />
            <ProductDefault/>
            <Footer/>
        </div>
    )
}