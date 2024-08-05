import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface LayoutContextType {
  layout: string;
  setLayout: (layout: string) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const [layout, setLayout] = useState(() => {
    // Initialize layout from localStorage or default to "2x2-grid"
    const savedLayout = localStorage.getItem("code-playground-layout");
    return savedLayout || "2x2-grid";
  });

  // Update localStorage whenever layout changes
  useEffect(() => {
    localStorage.setItem("code-playground-layout", layout);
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
