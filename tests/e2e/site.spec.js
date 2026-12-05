const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const fsPath = require("node:path");

const pages = [
  ["Home", "index.html"],
  ["Services", "services.html"],
  ["About", "about.html"],
  ["Contact", "contact.html"],
  ["Volunteer", "volunteer.html"],
  ["Donate", "donate.html"],
  ["Blog", "blog.html"],
  ["Gallery", "gallery.html"],
  ["Resources", "resources.html"],
];

test.beforeEach(async ({ page }) => {
  // Keep checks deterministic and independent of third-party CDN availability.
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "file:" || url.hostname === "127.0.0.1" || url.hostname === "localhost") return route.continue();
    return route.abort();
  });
});

test.describe("site pages and responsive layout", () => {
  for (const [name, path] of pages) {
    test(`${name} renders at desktop, tablet and mobile widths`, async ({ page }) => {
      const pageErrors = [];
      page.on("pageerror", (error) => pageErrors.push(error.message));
      for (const viewport of [
        { width: 1440, height: 900 },
        { width: 768, height: 1024 },
        { width: 390, height: 844 },
      ]) {
        await page.setViewportSize(viewport);
        await page.goto(path, { waitUntil: "domcontentloaded" });
        await expect(page.locator("header")).toBeVisible();
        await expect(page.locator("footer")).toBeAttached();
        await expect(page.locator("h1").first()).toBeVisible();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1,
        );
        expect(overflow, `${name} overflows at ${viewport.width}px`).toBe(false);
      }
      expect(pageErrors, `${name} raised browser page errors`).toEqual([]);
    });
  }

  test("mobile navigation opens, closes on Escape and navigates", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("index.html", { waitUntil: "domcontentloaded" });
    const menuButton = page.getByRole("button", { name: "Open navigation menu" });
    await menuButton.click();
    await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.locator(".nav-menu").getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/services\.html$/);
  });

  test("all primary page links resolve", async ({ page }) => {
    for (const [, path] of pages) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const links = await page.locator(".nav-menu a").evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );
      expect(links).toHaveLength(9);
      expect(new Set(links).size).toBe(9);
      for (const link of links) {
        expect(fs.existsSync(fsPath.join(__dirname, "../..", link)), `${link} is missing`).toBe(true);
      }
    }
  });
});

test.describe("interactions and forms", () => {
  test("home hero advances with its controls", async ({ page }) => {
    await page.goto("index.html", { waitUntil: "domcontentloaded" });
    const slides = page.locator(".hero-slide");
    const alignment = await page.locator(".slide-content").first().evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return {
        container: getComputedStyle(element).textAlign,
        heading: getComputedStyle(element.querySelector("h1")).textAlign,
        centerOffset: Math.abs((rect.left + rect.right) / 2 - innerWidth / 2),
      };
    });
    expect(alignment.container).toBe("center");
    expect(alignment.heading).toBe("center");
    expect(alignment.centerOffset).toBeLessThan(2);
    const before = await slides.evaluateAll((nodes) => nodes.findIndex((node) => node.classList.contains("active")));
    await page.getByRole("button", { name: /next slide/i }).click();
    const after = await slides.evaluateAll((nodes) => nodes.findIndex((node) => node.classList.contains("active")));
    expect(after).not.toBe(before);
  });

  test("about and resource accordions support keyboard activation", async ({ page }) => {
    await page.goto("about.html", { waitUntil: "domcontentloaded" });
    const governance = page.locator(".accordion-header").first();
    await governance.focus();
    await page.keyboard.press("Enter");
    await expect(governance).toHaveAttribute("aria-expanded", "true");
    await page.goto("resources.html", { waitUntil: "domcontentloaded" });
    const faq = page.locator(".faq-header").first();
    await faq.focus();
    await page.keyboard.press("Space");
    await expect(faq).toHaveAttribute("aria-expanded", "true");
  });

  test("blog filters and pagination update visible posts", async ({ page }) => {
    await page.goto("blog.html", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Training", exact: true }).click();
    await expect(page.locator(".blog-post:visible")).toHaveCount(3);
    await page.getByRole("button", { name: "All Posts" }).click();
    await expect(page.locator(".blog-post:visible")).toHaveCount(6);
    await page.getByRole("button", { name: "Load More Posts" }).click();
    await expect(page.locator(".blog-post:visible")).toHaveCount(10);
  });

  test("gallery filter and lightbox work with keyboard and Escape", async ({ page }) => {
    await page.goto("gallery.html", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Training", exact: true }).click();
    const item = page.locator(".gallery-item:visible").first();
    await expect(page.locator(".gallery-item:visible")).not.toHaveCount(0);
    await item.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#gallery-lightbox")).toHaveClass(/active/);
    await page.keyboard.press("Escape");
    await expect(page.locator("#gallery-lightbox")).not.toHaveClass(/active/);
  });

  test("required contact fields are validated without sending", async ({ page }) => {
    await page.goto("contact.html", { waitUntil: "domcontentloaded" });
    const form = page.locator("#contactForm");
    expect(await form.evaluate((node) => node.checkValidity())).toBe(false);
    await form.locator("#name").fill("Test Visitor");
    await form.locator("#email").fill("visitor@example.org");
    await form.locator("#subject").selectOption("general");
    await form.locator("#message").fill("Checking the form fields.");
    expect(await form.evaluate((node) => node.checkValidity())).toBe(true);
  });

  test("volunteer, newsletter and photo forms expose required-field validation", async ({ page }) => {
    await page.goto("volunteer.html", { waitUntil: "domcontentloaded" });
    expect(await page.locator("#volunteerForm").evaluate((form) => form.checkValidity())).toBe(false);
    await page.goto("blog.html", { waitUntil: "domcontentloaded" });
    expect(await page.locator("#newsletterForm").evaluate((form) => form.checkValidity())).toBe(false);
    await page.goto("gallery.html", { waitUntil: "domcontentloaded" });
    expect(await page.locator("#photoSubmissionForm").evaluate((form) => form.checkValidity())).toBe(false);
  });

  test("custom monthly and one-time gift fields appear when selected", async ({ page }) => {
    await page.goto("donate.html", { waitUntil: "domcontentloaded" });
    await page.locator("#monthly-amount").selectOption("other");
    await expect(page.locator("#custom-amount-group")).toBeVisible();
    await page.locator('label[for="amount-other"]').click();
    await expect(page.locator(".custom-amount-input")).toBeVisible();
  });
});
