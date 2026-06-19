import { defineConfig, devices } from "@playwright/test";

const visualReportDir =
  process.env.VISUAL_REPORT_DIR ??
  "governance-local/labo-factory/FACTORY_SESSION_setup-base-admin-frame_SC-02_2026-06-19_06h02/labo-action-loading/labo-test/version-actually/history-test/horodate-local/visual";

export default defineConfig({
  testDir: "./tests/visual",
  timeout: 45_000,
  expect: {
    timeout: 8_000
  },
  fullyParallel: false,
  retries: 0,
  reporter: [
    ["list"],
    ["html", { outputFolder: `${visualReportDir}/playwright-report`, open: "never" }],
    ["json", { outputFile: `${visualReportDir}/playwright-report.json` }]
  ],
  outputDir: `${visualReportDir}/artifacts`,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:8080",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [
    {
      name: "desktop-1440",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 }
      }
    },
    {
      name: "tablet-1024",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1024, height: 768 }
      }
    },
    {
      name: "mobile-390",
      use: {
        ...devices["Pixel 5"],
        viewport: { width: 390, height: 844 }
      }
    },
    {
      name: "tiny-320",
      use: {
        ...devices["Pixel 5"],
        viewport: { width: 320, height: 720 }
      }
    }
  ]
});
