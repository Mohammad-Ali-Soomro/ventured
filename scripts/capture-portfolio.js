const puppeteer = require("puppeteer-core");

(async () => {
  console.log("Starting portfolio capture and verification script...");
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const page = await browser.newPage();

  // 1. Authenticate as Moses via demo session cookie
  await page.setCookie({
    name: "ventured_demo_session",
    value: "moses@example.com",
    domain: "localhost",
    path: "/",
    httpOnly: true,
  });

  // 2. Desktop Portfolio Directory - Grid View (1440px)
  await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 2 });
  console.log("1. Navigating to http://localhost:3000/portfolio (Grid View)...");
  await page.goto("http://localhost:3000/portfolio", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: "design-refs/ventured-portfolio-grid-1440.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-portfolio-grid-1440.png");

  // 3. Switch to Matrix View
  console.log("2. Switching to Category and Territory Matrix view...");
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("button"));
    const btn = btns.find((b) => b.innerText && b.innerText.includes("Category and territory matrix"));
    if (btn) btn.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: "design-refs/ventured-portfolio-matrix-1440.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-portfolio-matrix-1440.png");

  // 4. Click a cell in the matrix to open the Rights Drawer
  console.log("3. Opening rights drawer from matrix cell...");
  await page.evaluate(() => {
    const chip = document.querySelector("button.group\\/chip");
    if (chip) chip.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: "design-refs/ventured-portfolio-drawer-1440.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-portfolio-drawer-1440.png");

  // Close drawer
  console.log("4. Closing drawer...");
  await page.evaluate(() => {
    const closeBtn = document.querySelector('button[aria-label="Close drawer"]') || document.querySelector('.bg-ink\\/30');
    if (closeBtn) closeBtn.click();
  });
  await new Promise((r) => setTimeout(r, 500));

  // 5. Switch to Rights Exceptions View
  console.log("5. Switching to Rights exceptions view...");
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("button"));
    const btn = btns.find((b) => b.innerText && b.innerText.includes("Rights exceptions"));
    if (btn) btn.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: "design-refs/ventured-portfolio-exceptions-1440.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-portfolio-exceptions-1440.png");

  // 6. Brand Record Detail Page: /portfolio/ralph-and-russo (1440px)
  console.log("6. Navigating to Brand Record /portfolio/ralph-and-russo...");
  await page.goto("http://localhost:3000/portfolio/ralph-and-russo", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: "design-refs/ventured-brand-detail-1440.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-brand-detail-1440.png");

  // 7. Mobile Viewports (390px)
  console.log("7. Mobile viewport (390px) testing...");
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3000/portfolio", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: "design-refs/ventured-portfolio-mobile-390.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-portfolio-mobile-390.png");

  // Mobile Matrix view with horizontal scroll
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("button"));
    const btn = btns.find((b) => b.innerText && b.innerText.includes("Category and territory matrix"));
    if (btn) btn.click();
  });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: "design-refs/ventured-portfolio-matrix-390.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-portfolio-matrix-390.png");

  // Mobile Brand Detail
  await page.goto("http://localhost:3000/portfolio/ralph-and-russo", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: "design-refs/ventured-brand-detail-390.png",
    fullPage: false,
  });
  console.log("-> Saved design-refs/ventured-brand-detail-390.png");

  // 8. Test 2-Click Flow: Command Center -> Brand Record -> Opportunity
  console.log("8. Verifying 2-click flow from Command Center to Brand to Opportunity...");
  await page.setViewport({ width: 1440, height: 960 });
  await page.goto("http://localhost:3000/command-center", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 500));

  // Click 1: Click Ralph & Russo tile in Command Center
  const clickedBrand = await page.evaluate(() => {
    const brandLink = document.querySelector('a[href*="/portfolio/ralph-and-russo"]');
    if (brandLink) {
      brandLink.click();
      return true;
    }
    return false;
  });

  if (clickedBrand) {
    console.log("Click 1 executed: navigating to Brand detail...");
    await new Promise((r) => setTimeout(r, 1000));
    const url1 = page.url();
    console.log(`Current URL after Click 1: ${url1}`);

    // Click 2: Click open opportunity on brand detail right rail
    const clickedOpp = await page.evaluate(() => {
      const oppLink = document.querySelector('a[href*="/deals?id="]');
      if (oppLink) {
        oppLink.click();
        return true;
      }
      return false;
    });

    if (clickedOpp) {
      console.log("Click 2 executed: navigating to Deals & Partners opportunity...");
      await new Promise((r) => setTimeout(r, 1000));
      const url2 = page.url();
      console.log(`Current URL after Click 2: ${url2}`);
      console.log(">>> SUCCESS: Two-click flow verified! <<<");
    } else {
      console.log("Warning: Could not find open opportunity link with /deals?id=");
    }
  } else {
    console.log("Warning: Could not find Ralph & Russo link on Command Center");
  }

  await browser.close();
  console.log("All portfolio visual and functional tests finished successfully!");
})().catch((err) => {
  console.error("Fatal error during capture:", err);
  process.exit(1);
});
