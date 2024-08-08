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
    let savedLayout = null;
    // const savedLayout = localStorage.getItem("code-playground-layout");
    if (global?.window !== undefined) {
      // Now it's safe to access window and localStorage
      savedLayout = localStorage.getItem("code-playground-layout");
    }

    return savedLayout === null ? "2x2-grid" : savedLayout;
  });

  // Update localStorage whenever layout changes
  useEffect(() => {
    if (global?.window !== undefined) {
      // Now it's safe to access window and localStorage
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
