export type ThemeTokenSet = {
  brand: string;
  brandStrong: string;
  accent: string;
  surface: string;
  logoText: string;
};

export const defaultTheme: ThemeTokenSet = {
  brand: "#0f766e",
  brandStrong: "#134e4a",
  accent: "#b45309",
  surface: "#f7faf9",
  logoText: "BA"
};

export const themePresets: ThemeTokenSet[] = [
  defaultTheme,
  {
    brand: "#1d4ed8",
    brandStrong: "#1e3a8a",
    accent: "#be123c",
    surface: "#f8fafc",
    logoText: "AF"
  },
  {
    brand: "#166534",
    brandStrong: "#14532d",
    accent: "#a16207",
    surface: "#f9fafb",
    logoText: "ID"
  }
];
