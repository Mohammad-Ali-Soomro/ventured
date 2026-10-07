const puppeteer = require("puppeteer-core");

(async () => {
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

  // 2. Desktop Command Center (1440px)
  await page.setViewport({ width: 1440, height: 1100, deviceScaleFactor: 2 });
  console.log("Navigating to http://localhost:3000/command-center (1440px)...");
  await page.goto("http://localhost:3000/command-center", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: "design-refs/ventured-command-center-1440.png",
    fullPage: false,
  });
  console.log("Saved design-refs/ventured-command-center-1440.png");

  // Full page desktop screenshot
  await page.screenshot({
    path: "design-refs/ventured-command-center-1440-full.png",
    fullPage: true,
  });
  console.log("Saved design-refs/ventured-command-center-1440-full.png");

  // 3. Mobile Command Center (390px)
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3000/command-center", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: "design-refs/ventured-command-center-390.png",
    fullPage: false,
  });
  await page.screenshot({
    path: "design-refs/ventured-command-center-390-full.png",
    fullPage: true,
  });
  console.log("Saved design-refs/ventured-command-center-390.png and full");

  // 4. Test interactive Approve button on Agent Exception Feed (at 1440px)
  await page.setViewport({ width: 1440, height: 1100, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3000/command-center", { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 400));

  const approveButtons = await page.$$("button");
  let clicked = false;
  for (const btn of approveButtons) {
    const text = await (await btn.getProperty("innerText")).jsonValue();
    if (text.includes("Approve")) {
      console.log("Clicking Approve button on Agent Exception Feed...");
      await btn.click();
      clicked = true;
      break;
    }
  }

  if (clicked) {
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({
      path: "design-refs/ventured-command-center-approved.png",
      fullPage: true,
    });
    console.log("Saved design-refs/ventured-command-center-approved.png");
  }

  await browser.close();
  console.log("Command Center visual verification and screenshots complete!");
})();
