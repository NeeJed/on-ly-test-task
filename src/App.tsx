import { useState, useEffect } from "react";
import LayoutDesktop from "./Layouts/Desktop/LayoutDesktop";
import LayoutMobile from "./Layouts/Mobile/LayoutMobile";

export const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 320);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 375);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (isMobile) {
    return <LayoutMobile />;
  }

  return <LayoutDesktop />;
};
