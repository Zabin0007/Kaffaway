import { useEffect, useRef, useState } from "react";

interface Offset {
  x: number;
  y: number;
}

interface UseParallaxCursorType{
  containerRef: React.RefObject<HTMLDivElement | null>;
  leftOffset: Offset;
  rightOffset: Offset;
  mousePos: Offset;
}

export function useParallaxCursor(intensity:number = 0.5,  rightIntensityMultiplier: number = -0.4):UseParallaxCursorType{
  const [mousePos, setMousePos] = useState<Offset>({ x: 0, y: 0 });
  const [leftOffset, setLeftOffset] = useState<Offset>({ x: 0, y: 0 });
  const [rightOffset, setRightOffset] = useState<Offset>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
    
useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setMousePos({ x, y });

      // Calculate center of container
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate distance from center
      const distX = x - centerX;
      const distY = y - centerY;

      // Apply parallax effect
      setLeftOffset({
        x: distX * intensity,
        y: distY * intensity,
      });

      setRightOffset({
        x: distX * intensity * rightIntensityMultiplier,
        y: distY * intensity * rightIntensityMultiplier,
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [intensity, rightIntensityMultiplier]);

  return { containerRef, leftOffset, rightOffset, mousePos };
}