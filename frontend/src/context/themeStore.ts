import { create }
from "zustand";

interface ThemeState {

  darkMode: boolean;

  toggleTheme: () => void;

}

const useThemeStore =
  create<ThemeState>((set) => ({

    darkMode:
      localStorage.getItem(
        "theme"
      ) === "dark",

    toggleTheme: () => {

      const isDark =
        document.documentElement
          .classList.toggle("dark");

      localStorage.setItem(
        "theme",
        isDark
          ? "dark"
          : "light"
      );

      set({
        darkMode: isDark,
      });

    },

  }));

export default useThemeStore;