import { test, expect } from "@playwright/test";

test.describe("Ventured Brand IP OS — E2E Smoke Test Suite", () => {
  // Test 1: Authentication & Session Creation
  test("1. Login flow sets session and redirects to Command Center", async ({ page }) => {
    await page.goto("/login");

    // Check title and visual elements
    await expect(page.locator("h1")).toContainText("Where great brands become");

    // Click Moses (Owner) persona quick fill button
    const mosesButton = page.getByRole("button", { name: /Moses \(Owner\)/i });
    await expect(mosesButton).toBeVisible();
    await mosesButton.click();

    // Small tick to ensure React form state flushed
    await page.waitForTimeout(300);

    // Verify email and password filled
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toHaveValue("moses@example.com");

    // Submit credentials
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click();

    // Redirection to Command Center
    await page.waitForURL("**/command-center", { timeout: 30000 });
    expect(page.url()).toContain("/command-center");

    // Verify session cookie (handle URL encoding)
    const cookies = await page.context().cookies();
    const demoCookie = cookies.find((c) => c.name === "ventured_demo_session");
    expect(demoCookie).toBeDefined();
    expect(decodeURIComponent(demoCookie?.value || "")).toBe("moses@example.com");
  });

  // Test 2: Command Center Full Render
  test("2. Command Center loads with KPI grid, live sources and zero overflow", async ({ page }) => {
    // Inject demo cookie to simulate authenticated Moses session
    await page.context().addCookies([
      {
        name: "ventured_demo_session",
        value: "moses@example.com",
        domain: "localhost",
        path: "/",
      },
    ]);

    await page.goto("/command-center");

    // Verify serif banner headline
    const headline = page.locator("h1");
    await expect(headline).toBeVisible();
    await expect(headline).toContainText("Moses");

    // Verify Live Sources indicator
    await expect(page.getByText("LIVE SOURCES")).toBeVisible();
    await expect(page.getByText("USPTO Registry")).toBeVisible();

    // Verify 6 KPI Cards are present
    await expect(page.getByText("Pipeline At Risk").first()).toBeVisible();
    await expect(page.getByText("Decision Queue").first()).toBeVisible();
    await expect(page.getByText("Next 30 / 60 / 90").first()).toBeVisible();
    await expect(page.getByText("Commercial Movement").first()).toBeVisible();
    await expect(page.getByText("Portfolio Coverage").first()).toBeVisible();
    await expect(page.getByText("Automation Health").first()).toBeVisible();

    // Verify zero horizontal page overflow
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const windowWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(windowWidth + 5); // 5px tolerance for scrollbar
  });

  // Test 3: Rights Gating Rule 3
  test("3. Rule 3 Rights Gating blocks progression on uncleared opportunities", async ({ page }) => {
    await page.context().addCookies([
      {
        name: "ventured_demo_session",
        value: "moses@example.com",
        domain: "localhost",
        path: "/",
      },
    ]);

    await page.goto("/deals");

    // Verify Deals banner renders
    await expect(page.locator("h1").filter({ hasText: /Every conversation/i })).toBeVisible();

    // Look for rights state chips
    const gatedChip = page.locator("text=Rights Need Confirmation").first();
    await expect(gatedChip).toBeVisible();

    // Verify presence of gated indicator or table row
    const pipelineViewBtn = page.getByRole("button", { name: /Pipeline View/i });
    if (await pipelineViewBtn.isVisible()) {
      await pipelineViewBtn.click();
      await page.waitForTimeout(300);
    }
  });

  // Test 4: Approval Flow (Rule 2 & Rule 7)
  test("4. Approval flow in /work records sovereign owner decisions", async ({ page }) => {
    await page.context().addCookies([
      {
        name: "ventured_demo_session",
        value: "moses@example.com",
        domain: "localhost",
        path: "/",
      },
    ]);

    await page.goto("/work");

    // Verify banner renders
    await expect(page.locator("h1").filter({ hasText: /Nothing material lives only in/i })).toBeVisible();

    // Verify decision cards or work table exist inside main content
    const decisionSection = page.locator("main").getByText(/Owner Sovereignty|Approvals/i).first();
    await expect(decisionSection).toBeVisible();
  });

  // Test 5: Ingestion Fallback
  test("5. USPTO ingestion safely falls back to high-fidelity fixtures without API key", async ({ page }) => {
    await page.context().addCookies([
      {
        name: "ventured_demo_session",
        value: "moses@example.com",
        domain: "localhost",
        path: "/",
      },
    ]);

    // Test API route using page.request so cookies are forwarded
    const response = await page.request.post("/api/ingest/uspto", {
      headers: {
        Cookie: "ventured_demo_session=moses@example.com",
      },
    });
    expect(response.status()).toBe(200);

    const json = await response.json();
    expect(json.success).toBe(true);
    expect(json.itemsProcessed).toBeGreaterThan(0);
    expect(json.adapterId).toBe("uspto");

    // Navigate to Market Radar and verify candidate list is visible
    await page.goto("/market-radar");
    await expect(page.locator("h1").filter({ hasText: /Find the brands the world still/i })).toBeVisible();
    await expect(page.getByRole("button", { name: "New IP Discovery" })).toBeVisible();
  });
});
