import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0f172a", // Dark Slate
                foreground: "#f8fafc", // Slate 50
                primary: "#10b981", // Emerald 500 (Income)
                secondary: "#f43f5e", // Rose 500 (Expense)
                accent: "#0ea5e9", // Sky 500 (AI/Info)
                card: "#1e293b", // Slate 800
                "card-hover": "#334155", // Slate 700
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
