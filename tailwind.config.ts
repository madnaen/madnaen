import type { Config } from "tailwindcss";

export default {
    darkMode: ['class', '.dark'], // Menggunakan class-based dark mode
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                accent: "var(--accent)",
                "accent-muted": "var(--accent-muted)",
                border: "var(--border)",
                muted: "var(--muted)",
                card: "var(--card)",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
                serif: ["var(--font-lora)", "Georgia", "serif"],
            },
        },
    },
    plugins: [],
} satisfies Config;
