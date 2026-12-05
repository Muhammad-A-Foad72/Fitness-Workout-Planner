
/* global module, require */

module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: [
    "variant",
    [
      "@media (prefers-color-scheme: dark) { &:not(.light, .light *) }",
      "&:is(.dark, .dark *)",
    ],
  ],
  theme: {
    extend: {
      boxShadow: {
        energy: "0 6px 18px -8px var(--color-energy)",
      },
    },
  },
  plugins: [require("./plugins/repwise.cjs")],
};