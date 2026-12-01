module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("_src/CSS/");
  eleventyConfig.addPassthroughCopy("./_src/img/");

  return {
    dir: {
      input: "_src",
      output: "_site",
    },
  };
};
