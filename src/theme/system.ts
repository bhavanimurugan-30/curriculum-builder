import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#eff6ff" }, 100: { value: "#dbeafe" },
          500: { value: "#3b82f6" }, 600: { value: "#2563eb" },
          700: { value: "#1d4ed8" }, 900: { value: "#1e3a8a" },
        },
      },
    },
    semanticTokens: {
      colors: {
        appBg: { value: "{colors.gray.50}" },
        cardBg: { value: "{colors.white}" },
      },
    },
  },
  globalCss: {
    "html, body, #root": { minHeight: "100%" },
    body: { bg: "appBg", color: "gray.800", fontFamily: "Inter, system-ui, sans-serif" },
    "*": { boxSizing: "border-box" },
  },
});

export const system = createSystem(defaultConfig, config);
