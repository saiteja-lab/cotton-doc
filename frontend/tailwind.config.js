/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'agri-green-50': '#f0fdf4',
                'agri-green-100': '#dcfce7',
                'agri-green-500': '#22c55e',
                'agri-green-600': '#16a34a',
                'agri-green-800': '#166534',
                'earth-brown-500': '#a16207',
            }
        },
    },
    plugins: [],
}
