import { test, expect } from "@playwright/test";
test("theme select", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const option = (name: string) =>
    page.locator("nav .theme-switcher").getByLabel(name + " theme");
  await expect(option("Auto")).toBeChecked();
  await expect(html).toHaveAttribute("data-theme", "light");
  await option("Dark").check();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.goto("/blog");
  await expect(option("Dark")).toBeChecked();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await option("Auto").check();
  await expect(html).toHaveAttribute("data-theme", "light");
  expect(
    await page.evaluate(() => localStorage.getItem("starlight-theme"))
  ).toBe("");
  await page.goto("/docs/");
  await expect(html).toHaveAttribute("data-theme", "light");
});
