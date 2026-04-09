/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./index.{js,jsx,ts,tsx}",
        "./app/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#b9f20d", // Verde Lima Padel
                background: "#0d0d08", // Negro Profundo con tinte cálido
                surface: "#222218", // Tarjetas y contenedores
                divider: "#333326",
                navigation: "#12120a",
                tprimary: "#ffffff",
                tsecondary: "#b1b1a1",
                tmuted: "#666666",
                win: "#b9f20d",
                loss: "#ef4444",
                pending: "#f59e0b",
                "surface-light": "#26261a", // Inputs y hover
            },
            fontFamily: {
                lexend: ["Lexend-Regular"],
                "lexend-light": ["Lexend-Light"],
                "lexend-medium": ["Lexend-Medium"],
                "lexend-semibold": ["Lexend-SemiBold"],
                "lexend-bold": ["Lexend-Bold"],
            },
        },
    },
    plugins: [],
};
