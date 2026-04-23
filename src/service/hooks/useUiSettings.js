import { useCallback, useMemo, useState, useEffect } from "react";
import { theme } from "../../ui/styles/themes/index";

export const useUiSettings = () => {
  const [themeType, setThemeType] = useState(() => {
    return localStorage.getItem('themeType') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('themeType', themeType);
  }, [themeType]);

  const activeTheme = useMemo(() => {
    return theme({ customization: { themeType } });
  }, [themeType]);

  const toggleTheme = useCallback(() => {
    setThemeType((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  return {
    themeType,
    activeTheme,
    toggleTheme,
  };
};

