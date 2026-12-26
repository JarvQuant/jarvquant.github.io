// Year-End Sale 2026: a bar above the header, an offer box and price lines in the pricing section.
// It switches itself on and off by the two times below; outside of them nothing is added to the page.
// The discount itself is a coupon and promotion code at Stripe with the same end, percentage and duration.
// To remove it: delete this file, sale.css and their two lines in index.html.
const START = Date.UTC(2026, 11, 27, 23, 0);  // 28 December 2026, 00:00 in Germany (CET)
const END = Date.UTC(2027, 0, 3, 23, 0);      // 4 January 2027, 00:00 in Germany (CET)
const CODE = "YEAREND35";
// 35 % off the list price, rounded the way Stripe rounds the discount
const PRICES = [["plan.pro.name", "€25.99"], ["plan.elite.name", "€51.99"], ["addon.name", "€19.49"]];

const TEXT = {
  en: {
    bar: "Year-End Sale: 35% off your first 3 months",
    until: "until January 3",
    more: "See the offer",
    title: "Year-End Sale: 35% off your first 3 months",
    how: "Pick your plan in the app and enter this code on the payment page. You pay the total shown there once the code is in. The app, the note next to the pay button and your confirmation email still show the regular price.",
    copy: "Copy code",
    copied: "Copied",
    line: "{p} / month for the first 3 months with code " + CODE,
    terms: "Valid for a new Operator, Architect or PANTHEON subscription bought by January 3, 2027, 11:59 pm CET. After the first 3 months the subscription renews every month at the regular price until you cancel. Cancel anytime, including during the first 3 months. PANTHEON needs an Operator plan, enter the code again when you add it. The code doesn't work for switching a plan you already have, and the discount ends if you move from Architect down to Operator. Not valid for Founder and can't be combined with other codes.",
  },
  de: {
    bar: "Jahresend-Aktion: 35 % Rabatt auf die ersten 3 Monate",
    until: "bis 3. Januar",
    more: "Zum Angebot",
    title: "Jahresend-Aktion: 35 % Rabatt auf die ersten 3 Monate",
    how: "Wähle deinen Tarif in der App und gib den Code auf der Bezahlseite ein. Du zahlst den Gesamtbetrag, der dort nach dem Einlösen steht. Die App, der Hinweis neben dem Bezahlknopf und die Bestätigungsmail nennen weiter den regulären Preis.",
    copy: "Code kopieren",
    copied: "Kopiert",
    line: "{p} / Monat in den ersten 3 Monaten mit Code " + CODE,
    terms: "Gilt für ein neues Abo von Operator, Architect oder PANTHEON, das bis zum 3. Januar 2027, 23:59 Uhr (MEZ) abgeschlossen wird. Nach den ersten 3 Monaten verlängert sich das Abo monatlich zum regulären Preis, bis du kündigst. Du kannst jederzeit kündigen, auch in den ersten 3 Monaten. PANTHEON setzt den Operator-Tarif voraus, gib den Code beim Dazubuchen noch einmal ein. Für den Wechsel eines laufenden Tarifs gilt der Code nicht, und der Rabatt endet, wenn du von Architect zu Operator wechselst. Gilt nicht für Founder und nicht zusammen mit anderen Codes.",
  },
};

const texts = [];                             // [element, key, price]
function el(tag, cls, key, price) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (key) texts.push([e, key, price]);
  return e;
}
function fill() {
  const t = TEXT[document.documentElement.lang] || TEXT.en;
  for (const [e, key, price] of texts) e.textContent = t[key].replace("{p}", price || "");
}

function show() {
  const bar = el("a", "sale-bar");
  bar.href = "#pricing";
  const code = el("b", "sale-code");
  code.textContent = CODE;
  bar.append(el("span", "", "bar"), code, el("span", "sale-until", "until"), el("span", "sale-more", "more"));
  const header = document.getElementById("header");
  header?.prepend(bar);
  bar.addEventListener("click", () => {       // like the links of the mobile menu (site.js)
    header?.classList.remove("menu-open");
    document.getElementById("menuBtn")?.setAttribute("aria-expanded", "false");
  });

  const box = el("div", "sale-box");
  const row = el("div", "sale-row");
  const big = el("code", "sale-big");
  big.textContent = CODE;
  const copy = el("button", "btn btn-secondary", "copy");
  copy.type = "button";
  copy.setAttribute("aria-live", "polite");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      copy.textContent = (TEXT[document.documentElement.lang] || TEXT.en).copied;
      setTimeout(fill, 1800);
    } catch (e) {
      getSelection().selectAllChildren(big);  // no clipboard access: select it for Ctrl+C
    }
  });
  row.append(big, copy);
  box.append(el("h3", "", "title"), el("p", "sale-how", "how"), row, el("p", "sale-terms", "terms"));
  document.querySelector("#pricing .plans")?.before(box);

  for (const [name, price] of PRICES) {
    const card = document.querySelector(`#pricing [data-i18n="${name}"]`)?.closest(".plan, .extra");
    card?.querySelector(".plan-price, .price")?.after(el("div", "sale-line", "line", price));
  }

  document.documentElement.classList.add("sale-on");
  fill();
  document.addEventListener("jq:lang", fill);
}

const now = Date.now();
if (now >= START && now < END) show();
