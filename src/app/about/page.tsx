"use client"

import CoreValues from "@/src/components/AboutSection/CoreValues";
import LookBook from "@/src/components/HomeSections/LookBook";
import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";

export default function About() {
    return (
        <div>
            <Header 
            height="h-[800px]" 
            video="/images/Philosophy.mp4" 
            title="About " 
            subtitle="Back to the roots. Forward with purpose."
            cardImage="/images/animated_logo.gif"
            content="KaffaWay is a premium coffee brand that unites two coffee-rich
lands Kaffa, Ethiopia, the birthplace of coffee, and Wayanad, India,
home to bold Robusta. By blending Ethiopian Arabica with Wayanad
Robusta, KaffaWay delivers a brew that is both heritage-rich and soulful.
             <br/> <br/> 
              More than coffee, KaffaWay is a cultural exchange celebrating tribal
traditions, authentic flavors, and the shared history of coffee across
continents. With a design rooted in storytelling, organic values, and
premium appeal, KaffaWay positions itself as a brand that traces
coffee back to its origins while crafting a global, modern identity.
            "
             />
             <CoreValues/>
             <LookBook 
                img1="/images/about1.png"
                img2="/images/about2.png"
                img3="/images/Storefront.png"
                img4="/images/about4.png"
                bg1="bg-[#6B4644]"
                bg2="bg-[#5B2F24]"
                bg3="bg-[#6B4644]"
                bg4="bg-gradient-to-r from-teal-700 to-teal-600"
             />
             <Footer/>
        </div>
    );
}