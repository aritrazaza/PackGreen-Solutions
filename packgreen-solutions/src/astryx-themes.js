import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

export const packgreenTheme = defineTheme({
  name: "packgreen",
  extends: neutralTheme,
  tokens: {
    "--color-accent": ["#2f6b4f", "#7fb996"],
    "--color-text-accent": ["#2f6b4f", "#8fcbab"],
    "--color-icon-accent": ["#2f6b4f", "#8fcbab"],
    "--color-background-body": ["#f7f4ee", "#141413"],
    "--color-background-surface": ["#fdfbf7", "#1c1b19"],
    "--color-background-muted": ["#efe9df", "#232220"],
    "--color-border-default": ["rgba(31,27,22,0.1)", "rgba(237,237,237,0.1)"],
    "--font-family-body": '"DM Sans", "Segoe UI", Arial, sans-serif',
    "--font-family-heading": '"Fraunces", Georgia, "Times New Roman", serif',
  },
});

export const themes = { packgreen: packgreenTheme };
export const defaultThemeSlug = "packgreen";
