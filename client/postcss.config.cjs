// postcss.config.js
module.exports = {
  plugins: [
    require('@tailwindcss/postcss')(), // Explicitly use the new package
    require('autoprefixer'),
  ],
};
