/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      gridTemplateColumns: {
        '16': 'repeat(16, minmax(0, 1fr))',
      },
      screens: {
        "3xl": "2560px",
      },
      keyframes: {
        "fade-in": {
          "0%": {
            opacity: 0,
          },
          "100%": {
            opacity: 1,
          },
        },
        "fade-out": {
                    "0%": {
                        opacity: 0
                    },
                    "100%": {
                        opacity: 1
                    },
                },
        fadeInRight: {
          "0%": { opacity: "0", transform: "translateX(100%)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": {
            visibility: "visible",
            transform: "translate3d(100%, 0, 0)",
          },
          "100%": {
            transform: "translate3d(0, 0, 0)",
          },
        },
        slideInUp: {
          "0%": {
            visibility: "visible",
            transform: "translate3d(0, 100%, 0)",
          },
          "100%": {
            transform: "translate3d(0, 0, 0)",
          },
        },
        fadeInUp: {
          "0%": {
            opacity: 0,
            transform: "translate3d(0, 100%, 0)",
          },
          "100%": {
            opacity: 1,
            transform: "translate3d(0, 0, 0)",
          },
        },
      },
      animation: {
        fadein: 'fade-in 0.5s ease-in-out  1',
        fadeout: 'fade-out 0.5s ease-in-out  1',
        fadeInRight: "fadeInRight 1s ease-in-out",
        fadeInRight2: "fadeInRight 2s ease-in-out",
        slideInRight: "slideInRight 1s ease-in-out",
        slideInUp: "slideInUp 1s ease-in-out",
        fadeInUp: "fadeInUp 1s ease-in-out",
      },
      fontFamily: {
        kollektifRegular: ["Regular"],
        kollektifBold: ["Bold"],
        kollektifItalic: ["Italic"],
        kollektifBoldItalic: ["BoldItalic"],
      },
    },
  },
  plugins: [],
}
