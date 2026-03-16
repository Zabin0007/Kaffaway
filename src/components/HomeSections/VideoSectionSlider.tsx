"use client";

import React, { useRef, useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface VideoSectionSliderProps {
  onScrollToNext?: () => void;
}

export default function VideoSectionSlider({ onScrollToNext }: VideoSectionSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const sections = [
    {
      id: 1,
      img: "/images/vector1.png",
      title: "Brand Story",
      subtitle: "Where Coffee was born",
      description:"KaffaWay was born from a simple idea to take coffee back to where it began and forward to where it belongs. In the quiet forests of Kaffa, Ethiopia, coffee was discovered centuries ago a gift from nature that brought people together through stories, warmth, and tradition. Far away, in the green hills of Wayanad, Kerala, coffee found a second home. Here, local farmers gave it a new life and a bold new character. KaffaWay connects these two worlds the birthplace and the home through a blend that carries both heritage and heart. It’s more than coffee; it’s a bridge between cultures, telling the story of how one humble bean traveled across lands, linking people through time and taste.",
      video: "/images/Orgin.mp4",
      className: "left",
    },
    {
      id: 2,
      img: "/images/connection.png",
      title: "Vision",
      subtitle: "Where Strength Meet soul",
       description:
        "To reconnect the world with the true spirit of coffee as a bridge between cultures, a symbol of heritage, and a moment of meaning in everyday life.",
      video: "/images/connection.mp4",
      className: "left",
    },
    {
      id: 3,
      img: "/images/Stars.png",
      title: "Mission",
      subtitle: "Roasted in rythm with the land",
      description:
       "To brew connections between lands, hands, and hearts through coffee that tells a story worth sharing.",
      video: "/images/Craft.mp4",
      className: "left",
    },
    {
      id: 4,
      img: "/images/philosophy.png",
      title: "Kaffaway",
      subtitle: "Brand Identity",
      description:
        "KaffaWay Coffee blends heritage and modernity, celebrating coffee’s origins in Ethiopia’s Kaffa and its flourishing cultivation in Kerala’s Wayanad.The brand identity reflects authenticity, richness, and cultural connection, combining earthy tones, organic forms, and contemporary design to create a visual language that honors tradition while appealing to today’s coffee lovers.",
      video: "/images/Philosophy.mp4",
      className: "center",
    },
  ];

  const numSlides = sections.length;

  // Detect mobile
  useEffect(() => {
    const detect = () => setIsMobile(window.innerWidth < 768);
    detect();
    window.addEventListener("resize", detect);
    return () => window.removeEventListener("resize", detect);
  }, []);

  useEffect(() => {
    ScrollTrigger.normalizeScroll(true);

    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".slide-panel");

      gsap.set(panels, { yPercent: 100 });
      gsap.set(panels[0], { yPercent: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          pinType: isMobile ? "transform" : "fixed", 
          scrub: isMobile ? 4.5 : 1,
          start: "top top",
          end: `+=${(numSlides - 1) * window.innerHeight}`,
          anticipatePin: 1,
          onLeave: () => onScrollToNext?.(),
        },
      });

      panels.forEach((panel, index) => {
        if (index === 0) return;
        tl.to(
          panel,
          {
            yPercent: 0,
            ease: "power2.out",
          },
          "+=0.3"
        );
      });
    });

    return () => ctx.revert();
  }, [isMobile, numSlides]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden overscroll-none"
    >
      <div className="absolute inset-0 w-full h-full">
        {sections.map((section) => (
          <div
            key={section.id}
            className="slide-panel absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-black/60 z-1"></div>

            <video
              src={section.video}
              className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none" 
              autoPlay
              loop
              muted
              playsInline
            />

            <div
              className={`absolute inset-0 flex flex-col justify-center text-white z-2 ${
                section.className === "center"
                  ? "items-center text-center px-4"
                  : "mx-2 lg:pl-12 lg:pr-1/2"
              }`}
            >
              <div
                className={
                  section.className === "center"
                    ? "flex flex-col items-center"
                    : "flex"
                }
              >
                <img
                  src={section.img}
                  className="size-10 lg:size-12 mb-4"
                  alt=""
                />
                <div className="max-w-lg lg:ms-2 lg:pe-5 mx-6">
                  <h1 className="text-lg  lg:text-3xl uppercase mb-1">
                    {section.title}
                  </h1>
                  <p className="text-base lg:text-xl uppercase font-light mb-6 lg:mb-8">
                    {section.subtitle}
                  </p>
                  <p className="text-xs text-justify lg:text-lg uppercase leading-relaxed">
                    {section.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
