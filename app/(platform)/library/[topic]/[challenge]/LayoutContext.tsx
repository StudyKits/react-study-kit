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

  useEffect(() => {
    // Initialize layout from localStorage or default to "2x2-grid"
    if (typeof window !== "undefined") {
      const savedLayout = localStorage.getItem(
        "code-playground-layout",
      ) as LayoutPreset;

      if (isMobile) {
        setLayout("mobile");
      } else {
        setLayout(savedLayout || "2x2-grid");
      }
    }
  }, [isMobile]);

  useEffect(() => {
    // Update localStorage whenever layout changes, but avoid updating for "mobile"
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
