import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,
  fullyParallel: false,
  reporter: "list",
  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    channel: "chrome",
    headless: true,
  },
  projects: [
    {
      name: "Desktop 1440px",
      use: {
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "Tablet 1024px",
      use: {
        viewport: { width: 1024, height: 768 },
      },
    },
    {
      name: "Mobile 390px",
      use: {
        viewport: { width: 390, height: 844 },
      },
    },
  ],
});
