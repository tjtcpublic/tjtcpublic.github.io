export default {
  base: "/EAA/261129/",
  build: {
    outDir: "../../welcome/pages/EAA/261129",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: "index.html",
        slides: "slides.html",
      },
    },
  },
};
