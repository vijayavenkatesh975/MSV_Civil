import tailwind from "@tailwindcss/vite";

export default {
  plugins: [tailwind()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("node_modules/react") ||
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react-router")
          ) {
            return "react-vendor";
          }
          if (id.includes("node_modules/three")) {
            return "three-vendor";
          }
          if (id.includes("node_modules/swiper")) {
            return "swiper";
          }
          if (id.includes("node_modules/gsap") || id.includes("node_modules/lenis")) {
            return "motion-lib";
          }
        },
      },
    },
  },
};
