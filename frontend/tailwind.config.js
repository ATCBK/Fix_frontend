/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{vue,js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            screens: {
                'max-sm': { 'max': '640px' }, // => @media (max-width: 640px) { ... }
                'max-md': { 'max': '768px' }, // => @media (max-width: 768px) { ... }
                'max-lg': { 'max': '1024px' }, // => @media (max-width: 1024px) { ... }
                'max-xl': { 'max': '1200px' }, // => @media (max-width: 1200px) { ... }
                'max-900': { 'max': '900px' }, // => @media (max-width: 900px) { ... }
                'min-md-max-900': { 'min': '768px', 'max': '900px' }, // => @media (min-width: 768px) and (max-width: 900px) { ... }
            },
        },
    },
    plugins: [],
}