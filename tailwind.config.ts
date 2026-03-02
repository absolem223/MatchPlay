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
                "brand-bg": "#001220",
                "brand-primary": "#4949BE",
                "brand-secondary": "#660F6E",
                "brand-accent": "#22d3ee",
            },
            boxShadow: {
                "game": "8px 8px 0px 0px rgba(0,0,0,0.3)",
                "game-hover": "12px 12px 0px 0px rgba(0,0,0,0.4)",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
