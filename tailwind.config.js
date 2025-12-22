/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#38e07b",
                // Light Mode
                "background": "#F8FAFC",
                "surface": "#FFFFFF",
                "surface-white": "#ffffff", // Alias/New for Encryption Screen
                "border": "#E2E8F0",
                "border-light": "#e5e7eb", // Specifically for Encryption Screen
                "text-main": "#111827", // Updated to heavier gray from Encryption HTML
                "text-secondary": "#6b7280", // Updated to gray 500
                "surface-accent": "#F1F5F9",
                "input-bg-light": "#f9fafb", // Specific for light inputs
                // Dark Mode & Legacy
                "background-light": "#f6f8f7", // Keeping for safety
                "background-dark": "#122017",
                "surface-dark": "#1c2620",
                "surface-card": "#1a251f",
                "border-dark": "#29382f",
                "text-secondary-dark": "#9eb7a8", // Renamed for Dark Mode usage
                "text-muted": "#9eb7a8",
                "input-bg": "#29382f",
                "surface-light": "#ffffff",
            },
            fontFamily: {
                "display": ["Spline Sans", "sans-serif"],
                "body": ["Noto Sans", "sans-serif"],
                "mono": ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
            },
            borderRadius: {
                "DEFAULT": "1rem",
                "lg": "1.5rem",
                "xl": "2rem", // Keep 2rem as xl to match existing config, user html used 3rem but let's stick to system or add 3rem as 2xl? User HTML has xl:3rem.
                "2xl": "3rem",
                "full": "9999px"
            },
            boxShadow: {
                'neon': '0 0 20px rgba(56, 224, 123, 0.2)',
                'modal': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                'card': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025)', // Updated to new spec
                'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                'float': '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.01)',
            }
        },
    },
    plugins: [],
}
