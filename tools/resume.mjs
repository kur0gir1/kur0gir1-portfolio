import { chromium } from "playwright";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL("resume.html", import.meta.url).href);
  await page.pdf({
    path: "public/Gilbert-Lerion-Resume.pdf",
    preferCSSPageSize: true,
    tagged: true,
    printBackground: true,
  });
} finally {
  await browser.close();
}
