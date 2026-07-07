/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAFAF8",
        obsidian: "#15130F",
        sand: "#ECE6D8",
        "sand-dark": "#DCD3BE",
        night: {
          DEFAULT: "#100E0B",
          surface: "#1B1712",
          border: "rgba(255,255,255,0.08)",
        },
        gold: {
          DEFAULT: "#C6A15B",
          light: "#DCC080",
          dark: "#9C7C3F",
        },
        rose: {
          DEFAULT: "#A9645A",
          light: "#C68C82",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(21, 19, 15, 0.08)",
        "glass-lg": "0 20px 60px -10px rgba(21, 19, 15, 0.15)",
        gold: "0 8px 24px -4px rgba(198, 161, 91, 0.35)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        thread: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        thread: "thread 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        twinkle: "twinkle 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
