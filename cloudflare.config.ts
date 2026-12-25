import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "nms-frigate-calc",
    compatibilityDate: "2026-10-08",
    observability: {
      enabled: true,
      headSamplingRate: 1,
      redactQueryString: false,
      issues: { enabled: true },
      logs: { enabled: true, headSamplingRate: 1, invocationLogs: true, persist: true },
      traces: { enabled: true, headSamplingRate: 1, persist: true },
    },
    assets: { notFoundHandling: "404-page" },
  },
});
