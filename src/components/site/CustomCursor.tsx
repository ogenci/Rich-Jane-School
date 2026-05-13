import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [menuRect, setMenuRect] = useState<DOMRect | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const ringTargetX = useMotionValue(0);
  const ringTargetY = useMotionValue(0);

  // Smooth spring physics for the ring
  const ringX = useSpring(ringTargetX, { damping: 20, stiffness: 250, mass: 0.5 });
  const ringY = useSpring(ringTargetY, { damping: 20, stiffness: 250, mass: 0.5 });

  useEffect(() => {
    let currentHover: HTMLElement | null = null;

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      if (!currentHover) {
        ringTargetX.set(e.clientX);
        ringTargetY.set(e.clientY);
      }
      if (!isVisible) setIsVisible(true);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const menuItem = target.closest('.menu-item-hover') as HTMLElement;
      if (menuItem) {
        currentHover = menuItem;
        const rect = menuItem.getBoundingClientRect();
        setMenuRect(rect);
        ringTargetX.set(rect.left + rect.width / 2);
        ringTargetY.set(rect.top + rect.height / 2);
        setIsHovered(false);
        return;
      }

      currentHover = null;
      setMenuRect(null);
      ringTargetX.set(e.clientX);
      ringTargetY.set(e.clientY);

      const isClickable = 
        target.closest('a') || 
        target.closest('button') || 
        target.classList.contains('clickable') ||
        getComputedStyle(target).cursor === 'pointer';
      
      setIsHovered(!!isClickable);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, [isVisible, mouseX, mouseY, ringTargetX, ringTargetY]);

  // Only show cursor on devices with a fine pointer (mouse/trackpad)
  // This allows it to work in mobile emulators on desktop
  if (typeof window !== "undefined" && !window.matchMedia('(pointer: fine)').matches) {
    return null;
  }

  const isMenuHover = !!menuRect;

  return (
    <>
      {/* 1. The Main Pointer Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-secondary rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible && !isMenuHover ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />
      
      {/* 2. The Outer Fluid Ring */}
      <motion.div
        className="fixed top-0 left-0 border pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isMenuHover ? menuRect.width : 32,
          height: isMenuHover ? menuRect.height : 32,
          borderRadius: isMenuHover ? menuRect.height / 2 : 16,
          scale: isMenuHover ? 1 : (isHovered ? 2 : 1),
          backgroundColor: isMenuHover ? "rgba(46, 204, 113, 0.1)" : (isHovered ? "rgba(46, 204, 113, 0.05)" : "rgba(46, 204, 113, 0)"),
          borderColor: isMenuHover ? "rgba(46, 204, 113, 0.3)" : (isHovered ? "rgba(46, 204, 113, 0.5)" : "rgba(46, 204, 113, 0.3)"),
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 20,
          mass: 0.5
        }}
      />
    </>
  );
};

