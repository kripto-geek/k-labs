import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        'gruvbox-dark': "var(--gruvbox-dark)",
        'gruvbox-bg': "var(--gruvbox-bg)",
        'gruvbox-gray': "var(--gruvbox-gray)",
        'gruvbox-orange': "var(--gruvbox-orange)",
        'gruvbox-orange-dark': "var(--gruvbox-orange-dark)",
        'gruvbox-orange-light': "var(--gruvbox-orange-light)",
        'gruvbox-green': "var(--gruvbox-green)",
        'gruvbox-green-light': "var(--gruvbox-green-light)",
        'gruvbox-cream': "var(--gruvbox-cream)",
        'gruvbox-beige': "var(--gruvbox-beige)",
        'gruvbox-red': "var(--gruvbox-red)",
        'gruvbox-yellow': "var(--gruvbox-yellow)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        float: {
          "0%, 100%": { 
            transform: "translateY(0px) rotate(0deg)" 
          },
          "33%": { 
            transform: "translateY(-10px) rotate(1deg)" 
          },
          "66%": { 
            transform: "translateY(-5px) rotate(-1deg)" 
          },
        },
        glitch: {
          "0%, 100%": { 
            transform: "translateX(0)" 
          },
          "20%": { 
            transform: "translateX(-2px)" 
          },
          "40%": { 
            transform: "translateX(-2px)" 
          },
          "60%": { 
            transform: "translateX(2px)" 
          },
          "80%": { 
            transform: "translateX(2px)" 
          },
        },
        matrix: {
          "0%": { 
            transform: "translateY(-100vh)" 
          },
          "100%": { 
            transform: "translateY(100vh)" 
          },
        },
        morph: {
          "0%, 100%": { 
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
          },
          "25%": { 
            clipPath: "polygon(0% 0%, 90% 10%, 100% 100%, 10% 90%)"
          },
          "50%": { 
            clipPath: "polygon(10% 0%, 100% 10%, 90% 100%, 0% 90%)"
          },
          "75%": { 
            clipPath: "polygon(0% 10%, 100% 0%, 100% 90%, 0% 100%)"
          },
        },
        "terminal-cursor": {
          from: { 
            opacity: "1" 
          },
          to: { 
            opacity: "0" 
          },
        },
        "fade-in-up": {
          from: {
            opacity: "0",
            transform: "translate3d(0, 40px, 0)",
          },
          to: {
            opacity: "1",
            transform: "translate3d(0, 0, 0)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
        glitch: "glitch 2s linear infinite",
        matrix: "matrix 20s linear infinite",
        morph: "morph 8s ease-in-out infinite",
        "terminal-cursor": "terminal-cursor 1s ease-in-out infinite alternate",
        "fade-in-up": "fade-in-up 0.6s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
