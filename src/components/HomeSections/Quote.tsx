'use client';

import { useParallaxCursor } from "@/src/hooks/useParallaxCursor";
import useTypingEffect from "@/src/hooks/useTypingEffect";
import Image from "next/image";

export default function Quote()  {
      const {containerRef, leftOffset, rightOffset} = useParallaxCursor(0.05, -0.8)
    
    const FULL_QUOTE = 
        "Blending heritage\n & craft\n to create coffee\n that feels timeless.";

    const displayedText = useTypingEffect(FULL_QUOTE , 50, 500); 
    const lines = displayedText.split('\n');
    


    return (
            <div  ref={containerRef}
            className={`w-full relative py-20 lg:py-40 bg-[#613B38] overflow-hidden h-1/2`}>
                <div       style={{
          transform: `translate(${leftOffset.x}px, ${leftOffset.y}px)`,
        }}
                >
                <Image
                    src='/images/Vector3.png'
                    alt="Abstract left drawing"
                    width={650}
                    height={650}
                    className="absolute left-0 bottom-[-600px]  opacity-80 z-0 hidden lg:block " 
                    priority
                />

                </div>
                 <Image
                    src='/images/Vector3.png'
                    alt="Abstract left drawing"
                    width={250}
                    height={250}
                    className="absolute left-[-60px] bottom-0  opacity-80 z-0 lg:hidden " 
                    priority
                />
                <div
                style={{
          transform: `translate(${rightOffset.x}px, ${rightOffset.y}px)`,
        }}
                >
                <Image
                    src='/images/Vector2.png'
                    alt="Abstract right drawing"
                    width={450}
                    height={450}
                    className="absolute right-0 bottom-[-390px] opacity-80 z-0 hidden lg:block"
                />
                </div>
                 <Image
                    src='/images/Vector2.png'
                    alt="Abstract right drawing"
                    width={150}
                    height={150}
                    className="absolute right-0 bottom-[210px] opacity-80 z-0 lg:hidden "
                />
                <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
                    <div className={`text-white font-medium leading-tight text-3xl lg:text-5xl lg:text-6xl tracking-wide min-h-40 lg:min-h-[220px] lg:min-h-[300px]`}>
                        {lines.map((line, index) => (
                            <p key={index} className="my-2" style={{ fontFamily: 'cursive' }}>
                                {line}
                            </p>
                        ))}
                    </div>
                    
                    <div className="mt-10 mx-auto w-35 h-35">
                        <Image
                            src='/images/Tea.gif'
                            alt="Scroll Down"
                            width={150}
                            height={150}
                        />
                    </div>
                </div>
                
            </div>
    );
}