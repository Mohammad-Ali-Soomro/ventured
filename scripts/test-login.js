const puppeteer = require("puppeteer-core");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const page = await browser.newPage();

  // Desktop Login (1440px)
  await page.setViewport({ width: 1440, height: 960 });
  await page.goto("http://localhost:3000/login", { waitUntil: "networkidle2" });
  await page.screenshot({ path: "design-refs/ventured-login-1440.png" });

  // Mobile Login (390px)
  await page.setViewport({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/login", { waitUntil: "networkidle2" });
  await page.screenshot({ path: "design-refs/ventured-login-390.png" });

  // Desktop Login Filled & Submitted
  await page.setViewport({ width: 1440, height: 960 });
  await page.goto("http://localhost:3000/login", { waitUntil: "networkidle2" });

  // Quick fill Moses (Owner)
  const buttons = await page.$$("button");
  for (const b of buttons) {
    const text = await (await b.getProperty("innerText")).jsonValue();
    if (text.includes("Moses (Owner)")) {
      await b.click();
      break;
    }
  }
  await new Promise((r) => setTimeout(r, 200));
  await page.screenshot({ path: "design-refs/ventured-login-filled.png" });

  // Click submit
  await page.click('button[type="submit"]');
  await page.waitForNavigation({ waitUntil: "networkidle2" }).catch(() => {});
  await page.screenshot({ path: "design-refs/ventured-after-login.png" });

  await browser.close();
  console.log("Login flow tested and screenshots saved successfully!");
})();
