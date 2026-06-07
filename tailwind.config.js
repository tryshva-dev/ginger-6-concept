export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#261a10",
        plum: "#7a3d16",
        berry: "#e33f8d",
        rose: "#ff8fbd",
        shell: "#fff5ee",
        mist: "#ffddec",
        matcha: "#b98631",
        gold: "#d99a2b",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(214, 72, 132, 0.12), 0 12px 34px rgba(122, 61, 22, 0.12)",
        product: "0 24px 70px rgba(38, 26, 16, 0.18)",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Cormorant Garamond", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
