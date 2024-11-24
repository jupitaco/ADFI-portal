"use client";
import { useEffect, useRef, ReactNode, FC } from "react";

interface ScrollToTopProps {
  children?: ReactNode;
  scrollBehavior?: ScrollBehavior;
  block?: ScrollLogicalPosition;
}

const ScrollToTop: FC<ScrollToTopProps> = ({
  children,
  scrollBehavior = "smooth",
  block = "start",
}) => {
  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (componentRef.current) {
      componentRef.current.scrollIntoView({
        behavior: scrollBehavior,
        block: block,
      });
    }
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div ref={componentRef} className="w-full">
      {children}
    </div>
  );
};

export default ScrollToTop;
