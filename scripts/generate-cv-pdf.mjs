#!/usr/bin/env node
/**
 * Render /cv-print with Chromium and write public/miikka-makela-cv.pdf.
 *
 * Usage:
 *   npm run cv:pdf
 *   CV_PDF_URL=http://127.0.0.1:4321/cv-print npm run cv:pdf   # server already up
 */

import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = path.join(ROOT, "public", "miikka-makela-cv.pdf");
const PORT = Number(process.env.CV_PDF_PORT ?? 4173);
const ASTRO_BIN = path.join(ROOT, "node_modules", "astro", "bin", "astro.mjs");

async function waitForServer(getUrl, exitPromise, timeoutMs = 90_000) {
  const start = Date.now();
  let exited = false;
  let exitCode = null;
  exitPromise.then((code) => {
    exited = true;
    exitCode = code;
  });

  while (Date.now() - start < timeoutMs) {
    if (exited) {
      throw new Error(`Astro dev server exited early with code ${exitCode}`);
    }
    const url = getUrl();
    if (url) {
      try {
        const response = await fetch(url, { redirect: "follow" });
        if (response.ok) return url;
      } catch {
        // server still starting
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  throw new Error(`Timed out waiting for ${getUrl() ?? "Astro dev server"}`);
}

function startDevServer() {
  let detectedBaseUrl = null;
  const child = spawn(
    process.execPath,
    [ASTRO_BIN, "dev", "--host", "127.0.0.1", "--port", String(PORT)],
    { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] }
  );

  const captureUrl = (chunk) => {
    const match = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+\//);
    if (match) detectedBaseUrl = match[0];
  };
  child.stdout.on("data", captureUrl);
  child.stderr.on("data", captureUrl);

  const exitPromise = new Promise((resolve) => {
    child.on("exit", resolve);
    child.on("error", () => resolve(-1));
  });

  return {
    child,
    exitPromise,
    getUrl: () => (detectedBaseUrl ? `${detectedBaseUrl}cv-print` : `http://127.0.0.1:${PORT}/cv-print`)
  };
}

async function main() {
  let server;
  let browser;
  try {
    let targetUrl = process.env.CV_PDF_URL;
    if (!targetUrl) {
      server = startDevServer();
      targetUrl = await waitForServer(server.getUrl, server.exitPromise);
    }

    await mkdir(path.dirname(OUTPUT), { recursive: true });

    browser = await chromium.launch();
    const page = await browser.newPage();
    await page.emulateMedia({ media: "print" });
    await page.goto(targetUrl, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const styles = getComputedStyle(document.documentElement);
      for (const token of ["--font", "--font-heading", "--font-alt"]) {
        const family = styles.getPropertyValue(token).split(",")[0].trim();
        const faces = await document.fonts.load(`12pt ${family}`, "Miikka Mäkelä");
        if (!faces.length) throw new Error(`Missing CV font: ${family}`);
      }
      await document.querySelector(".cv-hero__photo img.progressive-image__full").decode();
    });
    await page.pdf({
      path: OUTPUT,
      format: "A4",
      printBackground: true,
      tagged: true,
      preferCSSPageSize: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" }
    });

    console.log(`Wrote ${OUTPUT}`);
  } finally {
    await browser?.close();
    server?.child.kill("SIGTERM");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
