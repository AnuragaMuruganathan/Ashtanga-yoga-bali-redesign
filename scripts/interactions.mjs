// Interaction tests for the one-page site.
// Usage: node scripts/interactions.mjs <baseWithMailMock> <baseWithoutMailConfig> <mockPort>
// The first server must run with RESEND_BASE_URL=http://localhost:<mockPort>,
// RESEND_API_KEY=re_test and APPLICATION_FROM set; this script hosts the mock.
import http from "node:http";
import { chromium } from "playwright";

const [base, baseNoMail, mockPort = "5873"] = process.argv.slice(2);
const sent = [];
const mock = http
  .createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      sent.push({ url: req.url, body: JSON.parse(body || "{}") });
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ id: "mock-email-id" }));
    });
  })
  .listen(Number(mockPort));

const results = [];
const check = (name, ok, detail = "") => results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
const browser = await chromium.launch();
const settle = (page, ms = 900) => page.waitForTimeout(ms);
const sectionTop = (page, id) =>
  page.evaluate((id) => {
    const header = document.querySelector("header").getBoundingClientRect().bottom;
    return Math.round(document.getElementById(id).getBoundingClientRect().top - header);
  }, id);
// Sections are as tall as their content, so the last one may sit lower when the
// page has reached its end; it counts as landed if it is then fully below the header.
const landsOn = (page, id) =>
  page.evaluate((id) => {
    const header = document.querySelector("header").getBoundingClientRect().bottom;
    const top = document.getElementById(id).getBoundingClientRect().top - header;
    const atEnd = Math.abs(scrollY + innerHeight - document.documentElement.scrollHeight) < 2;
    return Math.abs(top) <= 16 || (atEnd && top >= 0);
  }, id);

// Desktop navigation: anchors land below the header and the active link follows.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${base}/`);
  const nav = page.getByRole("navigation", { name: "Sections" }).first();
  for (const [label, id] of [["Programs", "programs"], ["Lineage", "lineage"], ["Prem’s book", "book"], ["FAQ", "faq"]]) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await settle(page);
    const offset = await sectionTop(page, id);
    check(`nav "${label}" lands below the header`, offset >= 0 && offset <= 16, `${offset}px`);
    const current = await nav.getByRole("link", { name: label, exact: true }).getAttribute("aria-current");
    check(`nav "${label}" marked active`, current === "true");
  }
  await page.getByRole("link", { name: "Apply", exact: true }).first().click();
  await settle(page, 2500);
  check("header Apply lands on the form", await landsOn(page, "apply"));
  await page.getByRole("link", { name: /back to top/ }).first().click();
  await settle(page, 2500);
  check("logo returns to top", (await page.evaluate(() => scrollY)) < 5);
  await page.close();
}

// Mobile menu.
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${base}/`);
  const open = page.getByRole("button", { name: "Open menu" });
  await open.click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  check("mobile menu opens", await dialog.isVisible());
  check("scroll locked while open", (await page.evaluate(() => document.documentElement.style.overflow)) === "hidden");
  for (let i = 0; i < 30; i++) await page.keyboard.press("Tab");
  check("focus trapped in menu", await dialog.evaluate((d) => d.contains(document.activeElement)));
  await page.keyboard.press("Escape");
  await settle(page, 500);
  check("Escape closes mobile menu", (await dialog.count()) === 0);
  await open.click();
  await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "The shala" }).click();
  await settle(page, 1200);
  check("menu link closes the menu", (await page.getByRole("dialog", { name: "Menu" }).count()) === 0);
  check("menu link scrolls to its section", Math.abs(await sectionTop(page, "shala")) <= 16, `${await sectionTop(page, "shala")}px`);
  check("scroll unlocked after close", (await page.evaluate(() => document.documentElement.style.overflow)) !== "hidden");
  await page.close();
}

// FAQ, lineage, and Apply buttons prefilling the form.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${base}/`);
  const last = page.locator("#faq details").last();
  await last.locator("summary").click();
  check("FAQ item toggles open", await last.evaluate((d) => d.open));

  const track = page.locator(".lineage-track");
  await track.scrollIntoViewIfNeeded();
  const before = await track.evaluate((el) => el.scrollLeft);
  await page.getByRole("button", { name: "Later" }).click();
  await settle(page);
  check("lineage advances with Later", (await track.evaluate((el) => el.scrollLeft)) > before);

  await page.locator("#programs").getByRole("link", { name: "Apply", exact: true }).first().click();
  await settle(page, 2500);
  const program = page.getByLabel("Please mention which class", { exact: false });
  check("program Apply prefills the form", (await program.inputValue()) === "Teacher Intensive", await program.inputValue());
  check("program Apply lands on the form", await landsOn(page, "apply"));
  await page.close();
}

// Legacy URLs redirect to their section; the free PDF keeps its address.
{
  const ctx = await browser.newContext();
  for (const [from, to] of [
    ["/about-us/prem/", "/#teachers"],
    ["/teacher-intensive-course/", "/#programs"],
    ["/the-only-way-out-is-in/", "/#book"],
    ["/contact/", "/#apply"],
    ["/faq/", "/#faq"],
  ]) {
    const res = await ctx.request.get(base + from, { maxRedirects: 0 });
    const loc = res.headers()["location"] ?? "";
    check(`redirect ${from}`, [301, 307, 308].includes(res.status()) && loc.endsWith(to), `${res.status()} -> ${loc}`);
  }
  check("free download PDF served", (await ctx.request.head(`${base}/wp-content/uploads/2019/09/Ashtanga-Yoga-Primary-Series.pdf`)).status() === 200);
  await ctx.close();
}

// Application form (guided steps).
const fill = (page, label, value) => page.locator("#apply").getByLabel(label, { exact: false }).first().fill(value);
const next = (page) => page.locator("#apply").getByRole("button", { name: /Continue|Review answers/ }).click();
async function completeSteps(page, { program = "Practice Intensive" } = {}) {
  if (program !== null) await fill(page, "Please mention which class", program);
  await fill(page, "Your Name", "Test Applicant");
  await fill(page, "Your Email", "applicant@example.com");
  await fill(page, "Where are you from?", "Netherlands");
  await fill(page, "How old are you?", "34");
  await page.locator("#apply").getByLabel("Female").check();
  await fill(page, "How did you hear about us?", "A friend");
  await next(page);
  await fill(page, "How long have you had a daily mysore practice", "Two years, current");
  await fill(page, "If you are new to the practice", "Full primary series");
  await fill(page, "Do you study regularly with a teacher", "With a teacher");
  await fill(page, "Who is your main teacher", "Local shala");
  await next(page);
  await fill(page, "How long do you want to study", "4 weeks");
  await fill(page, "When would you like to come?", "January 2027");
  await fill(page, "Are you dealing with any injuries?", "None");
  await fill(page, "Are you under any medical care?", "No");
  await fill(page, "Are you taking any prescribed medications?", "No");
  await next(page);
}
const alert = (page) => page.locator("#apply form [role=alert]");
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${base}/?program=Teacher%20Intensive#apply`);
  await settle(page, 400);
  const program = page.getByLabel("Please mention which class", { exact: false });
  check("?program= prefills the form", (await program.inputValue()) === "Teacher Intensive");
  check("only step 1 visible", !(await page.getByLabel("Who is your main teacher", { exact: false }).isVisible()));
  await next(page);
  check("Continue with empty answers shows inline errors", (await page.locator("#apply [aria-invalid=true]").count()) >= 5);
  await fill(page, "Your Email", "not-an-email");
  await next(page);
  check("invalid email caught before moving on", (await page.getByText("Please enter a valid email address.").count()) === 1);
  await page.locator("input[name=name]").focus();
  await page.keyboard.press("Enter");
  check("Enter does not submit early", (await alert(page).count()) === 0);
  await settle(page, 4200);
  await completeSteps(page, { program: null });
  check("review lists answers", (await page.getByText("January 2027").count()) === 1);
  await page.getByRole("button", { name: /Edit Your practice/ }).click();
  check("Edit returns to that step", await page.getByRole("heading", { name: "Your practice" }).isVisible());
  await next(page);
  await next(page);
  await page.getByRole("button", { name: "Send application" }).click();
  await page.getByRole("status").waitFor({ timeout: 15000 }).catch(() => {});
  check("valid submit shows success", (await page.getByText("Thank you, Test.").count()) === 1);
  const mail = sent.at(-1)?.body;
  check("email delivered to Resend API", !!mail);
  check("addressed to info@ with applicant reply-to", [mail?.to].flat().includes("info@ashtangayogabali.com") && [mail?.reply_to ?? mail?.replyTo].flat().includes("applicant@example.com"));
  check("subject names program and applicant", mail?.subject === "Application: Teacher Intensive — Test Applicant", mail?.subject);
  check("all answers in email body", ["Netherlands", "Full primary series", "January 2027", "Female"].every((v) => mail?.text?.includes(v)));
  await page.close();
}
{
  const before = sent.length;
  const page = await browser.newPage();
  await page.goto(`${base}/#apply`);
  await page.locator('input[name="website"]').evaluate((el) => (el.value = "spam"));
  await settle(page, 4200);
  await completeSteps(page);
  await page.getByRole("button", { name: "Send application" }).click();
  await alert(page).waitFor();
  check("honeypot submission rejected", sent.length === before);
  await page.close();
}
{
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(`${base}/`);
  check("no-JS: all questions visible", await page.getByLabel("Are you taking any prescribed medications?", { exact: false }).isVisible());
  check("no-JS: submit button visible", await page.getByRole("button", { name: "Send application" }).isVisible());
  check("no-JS: hero and photos render", await page.locator("h1").isVisible());
  await ctx.close();
}
if (baseNoMail) {
  const page = await browser.newPage();
  await page.goto(`${baseNoMail}/#apply`);
  await settle(page, 4200);
  await completeSteps(page);
  await page.getByRole("button", { name: "Send application" }).click();
  await alert(page).waitFor();
  check("missing mail config tells applicant to email", (await alert(page).innerText()).includes("info@ashtangayogabali.com"));
  await page.close();
}

// Reduced motion: nothing left hidden after scrolling the whole page.
{
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/`);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  await settle(page, 500);
  const hidden = await page.evaluate(() => [...document.querySelectorAll("main *")].filter((el) => getComputedStyle(el).opacity === "0").length);
  check("reduced motion: nothing hidden", hidden === 0, `${hidden} hidden`);
  await ctx.close();
}

await browser.close();
mock.close();
console.log(results.join("\n"));
console.log(`\n${results.filter((r) => r.startsWith("FAIL")).length} failed of ${results.length}`);
