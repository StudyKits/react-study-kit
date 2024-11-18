import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { useMediaQuery } from "usehooks-ts";

import { LayoutPreset } from "./AdvancedPlayground";

interface LayoutContextType {
  layout: LayoutPreset;
  setLayout: (layout: LayoutPreset) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const isMobile = useMediaQuery("(max-width: 639px)");
  const [layout, setLayout] = useState<LayoutPreset>("2x2-grid");

  // Load initial layout
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLayout = localStorage.getItem(
        "code-playground-layout",
      ) as LayoutPreset;

      if (isMobile) {
        setLayout("mobile");
      } else if (savedLayout) {
        // Only set if savedLayout exists
        setLayout(savedLayout);
      }
    }
  }, []); // Remove isMobile from dependencies

  // Handle mobile changes separately
  useEffect(() => {
    if (isMobile) {
      setLayout("mobile");
    } else {
      // When switching back from mobile, restore the saved layout
      const savedLayout = localStorage.getItem(
        "code-playground-layout",
      ) as LayoutPreset;
      if (savedLayout) {
        setLayout(savedLayout);
      }
    }
  }, [isMobile]);

  // Save layout changes
  useEffect(() => {
    if (typeof window !== "undefined" && layout && layout !== "mobile") {
      localStorage.setItem("code-playground-layout", layout);
    }
  }, [layout]);

  return (
    <LayoutContext.Provider value={{ layout, setLayout }}>
      {children}
    </LayoutContext.Provider>
  );
};

export const useLayout = () => {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }
  return context;
};
