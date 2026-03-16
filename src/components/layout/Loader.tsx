"use client";
import { useState, useEffect } from "react";

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true)
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    const hideTimer = setTimeout(() => {
      setIsVisible(false)
      document.body.style.overflow = ""
    }, 3050);
    return () => {
      clearTimeout(timer)
      clearTimeout(hideTimer)
      document.body.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null; 

  return (
    <div       
    className={`
        fixed inset-0 flex items-center justify-center
        bg-[#5b3734] z-9999
        transition-opacity duration-700 ease-out
        ${!isLoading ? "opacity-0 pointer-events-none" : "opacity-100"}
      `}
>
        <img src="/images/preloader.gif" className={`
          w-40 h-auto
          transition-transform duration-2000 ease-in-out
          ${!isLoading ? "-translate-y-[65vh] scale-75" : "translate-y-0 scale-100"}
        `} alt="" />
    </div>
  );
}
