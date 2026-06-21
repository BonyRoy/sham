import { useEffect, useState } from "react";
import { CommonContext } from "./commonContext";

const THEME_KEY = "soham-theme";

const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  return saved === "dark" || saved === "light" ? saved : "light";
};

const CommonProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return (
    <CommonContext.Provider value={{ theme, setTheme }}>
      {children}
    </CommonContext.Provider>
  );
};

export default CommonProvider;
