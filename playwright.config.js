const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `file://${__dirname}/`,
    browserName: "chromium",
    headless: true,
  },
});
