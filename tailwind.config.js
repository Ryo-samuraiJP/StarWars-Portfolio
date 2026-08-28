import tailwindcssTextshadow from "tailwindcss-textshadow";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        starwars__opening: ["Trade Gothic", "sans-serif"],
      },
      animation: {
        "profile-effect": "profile__effect 8s ease-in-out infinite 1s",
        scrolldown: "scrolldown-guide 2s infinite",
        arrow: "arrow 500ms ease infinite alternate",
        "arrow-delay": "arrow 500ms ease infinite alternate 250ms",
        "meteor-effect": "meteor 5s linear infinite",
        "shining-effect": "shining 2s linear infinite",
      },
      keyframes: {
        profile__effect: {
          "0%": {
            borderRadius: "60% 40% 30% 70%/60% 30% 70% 40%",
          },
          "50%": {
            borderRadius: "30% 60% 70% 40%/50% 60% 30% 60%",
          },
          "100%": {
            borderRadius: "60% 40% 30% 70%/60% 30% 70% 40%",
          },
        },
        "scrolldown-guide": {
          "0%": { opacity: 0, height: "6px" },
          "40%": { opacity: 1, height: "10px" },
          "80%": {
            transform: "translate(0, 20px)",
            height: "10px",
            opacity: 0,
          },
          "100%": { height: "3px", opacity: 0 },
        },
        arrow: {
          from: { opacity: 0 },
          to: { opacity: 0.5 },
        },
        meteor: {
          "0%": { transform: "rotate(215deg) translateX(0)", opacity: "1" },
          "70%": { opacity: "1" },
          "100%": {
            transform: "rotate(215deg) translateX(-500px)",
            opacity: "0",
          },
        },
        shining: {
          from: {
            backgroundPosition: "0 0",
          },
          to: {
            backgroundPosition: "-200% 0",
          },
        },
      },
      textShadow: {
        neon: "0 0 5px var(--color-neon), 0 0 10px var(--color-neon), 0 0 20px var(--color-neon), 0 0 30px var(--color-neon)",
      },
      colors: {
        background: "var(--color-page-background)",
        color: "var(--color-page-text)",
        neon: "var(--color-neon-soft)",
        black: "var(--color-black)",
        white: "var(--color-white)",
        transparent: "var(--color-transparent)",
        yellow: { 500: "var(--color-accent-yellow)" },
        red: { 500: "var(--color-accent-red)", 600: "var(--color-status-error)" },
        green: { 600: "var(--color-status-success)" },
        blue: { 400: "var(--color-blue-400)", 800: "var(--color-blue-800)" },
        sky: {
          50: "var(--color-sky-50)",
          300: "var(--color-sky-300)",
          500: "var(--color-sky-500)",
          800: "var(--color-sky-800)",
          950: "var(--color-sky-950)",
        },
        slate: {
          50: "var(--color-slate-50)", 100: "var(--color-slate-100)",
          300: "var(--color-slate-300)", 400: "var(--color-slate-400)",
          500: "var(--color-slate-500)", 600: "var(--color-slate-600)",
          700: "var(--color-slate-700)", 800: "var(--color-slate-800)",
        },
        gray: {
          100: "var(--color-gray-100)", 200: "var(--color-gray-200)",
          300: "var(--color-gray-300)", 400: "var(--color-gray-400)",
          500: "var(--color-gray-500)", 600: "var(--color-gray-600)",
          700: "var(--color-gray-700)",
        },
        purple: { 800: "var(--color-purple-800)", 900: "var(--color-purple-900)" },
        violet: { 800: "var(--color-violet-800)" },
        indigo: { 500: "var(--color-indigo-500)" },
      },
    },
  },
  plugins: [tailwindcssTextshadow],
};
