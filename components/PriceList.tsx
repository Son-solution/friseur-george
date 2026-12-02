import type { ReactNode } from "react";

/**
 * /preisliste/ as real text, reproducing the price-list image (uploads/2026/03/Neu-1.png)
 * 1:1 – same columns, groups, wording (incl. its spacing quirks) and prices.
 * Desktop: three columns with white dividers (Damen | Damen cont. | Herren).
 * Mobile: the columns stacked, exactly like the three mobile images.
 * Styles: .fg-prices in app/styles/custom.css.
 */

type Row =
  /** service line: name + up to 3 prices (null = empty slot, keeps M/L/XL alignment) */
  | { t: "item"; name: ReactNode; p?: (string | null)[] }
  /** underlined group heading, optionally with prices on the same line */
  | { t: "head"; name: ReactNode; extra?: ReactNode; p?: (string | null)[] }
  /** size labels (M / L / XL) in the price slots, after a name or alone */
  | { t: "sizes"; name?: ReactNode; labels: (string | null)[] }
  /** prices only (the line under a size-label row) */
  | { t: "prices"; p: (string | null)[] }
  /** extra vertical space between groups */
  | { t: "gap"; size?: "s" | "l" };

type Column = { title?: string; slots: 1 | 3; rows: Row[] };

const DAMEN: Column = {
  title: "Damen",
  slots: 3,
  rows: [
    { t: "item", name: "Schnitt (Cut & Go)", p: ["30€"] },
    { t: "item", name: "Pflegeschnitt ( Cut & Go)", p: ["40€"] },
    { t: "sizes", name: "Waschen + Schneiden +Föhnen", labels: ["M", "L", "XL"] },
    { t: "prices", p: ["45€", "50€", "55€"] },
    { t: "head", name: "Föhnen" },
    { t: "item", name: "Waschen + Föhnen", p: ["25€", "27€", "32€"] },
    { t: "gap" },
    { t: "head", name: "Farbe", extra: " (Pur)", p: ["40€", "60€", "80€"] },
    { t: "item", name: "Farbe + (Cut & Go)", p: ["70€", "90€", "110€"] },
    { t: "item", name: "Farbe + Schneiden + Föhnen", p: ["85€", "110€", "135€"] },
    { t: "item", name: "Nuancierung (Tönung)", p: ["40€", "50€", "60€"] },
    { t: "gap" },
    { t: "head", name: "Foliensträhnen" },
    { t: "item", name: "Foliensträhnen  OK + Seiten", p: ["110€", "130€", "150€"] },
    { t: "item", name: "Foliensträhnen komplett", p: ["140€", "160€", "170€"] },
    { t: "gap" },
    { t: "head", name: "Balayage" },
    { t: "item", name: "Balayage pur", p: [null, "160€", "170€"] },
    { t: "item", name: "Balayage + (Cut & Go)", p: [null, "180€", "190€"] },
    { t: "item", name: "Balayage Komplettpaket+Olaplex", p: [null, "200€", "220€"] },
    { t: "gap" },
    { t: "head", name: "Blondierung", p: ["140€", "160€", "180€"] },
    { t: "item", name: "Blondierwäsche", p: [null, "50€", "60€"] },
    { t: "gap", size: "s" },
    { t: "sizes", name: <span className="fg-prices-headname">Dauerwelle</span>, labels: ["M", "L", null] },
    { t: "prices", p: ["75€", "100€", null] },
    { t: "head", name: "Pflege" },
    { t: "item", name: "Olaplex", p: ["1x 5€"] },
    { t: "item", name: "Olaplex Treatment", p: ["25€"] },
    { t: "item", name: "Intensivpflege", p: ["10€"] },
    { t: "item", name: "Color Pflege", p: ["12€"] },
    { t: "item", name: "Schnellpflege", p: ["5€"] },
  ],
};

const DAMEN_2: Column = {
  slots: 1,
  rows: [
    {
      t: "head",
      name: (
        <>
          Keratin <span className="fg-prices-u">Bioglättung</span>
        </>
      ),
      p: ["ab175€"],
    },
    { t: "head", name: "Hochstecken" },
    { t: "item", name: "Flechten Pur", p: ["35€"] },
    { t: "item", name: "Halb stecken", p: ["50€"] },
    { t: "item", name: "Komplett stecken", p: ["60€"] },
    { t: "item", name: "Locken", p: ["40€"] },
    { t: "head", name: "Braut" },
    { t: "item", name: "Braut Haare", p: ["175€"] },
    { t: "item", name: "Braut Make-up", p: ["175€"] },
    { t: "item", name: "Brautfriseur + Extensions", p: ["200€"] },
    { t: "item", name: "Brautfriseur + Make-up", p: ["350€"] },
    { t: "gap" },
    { t: "head", name: "Kosmetik" },
    { t: "item", name: "Komplettpaket (zupfen-färben)", p: ["25€"] },
    { t: "item", name: "Augenbrauen formen", p: ["10€"] },
    { t: "item", name: "Wimpern färben", p: ["10€"] },
    { t: "item", name: "Augenbrauen färben", p: ["10€"] },
    { t: "gap", size: "l" },
    { t: "head", name: "Make-up" },
    { t: "item", name: "Tages Make-up", p: ["50€"] },
    { t: "item", name: "Abend Make-up", p: ["60€"] },
    { t: "item", name: "Abend Make-up + Wimpern", p: ["70€"] },
    { t: "item", name: "Wimpern", p: ["10€"] },
    { t: "head", name: "Extensions" },
    { t: "item", name: "Preisberechnung nach Beratung" },
  ],
};

const HERREN: Column = {
  title: "Herren",
  slots: 1,
  rows: [
    { t: "item", name: "Waschen + Schneiden  + Föhnen", p: ["23€"] },
    { t: "item", name: "Trockenschnitt", p: ["20€"] },
    { t: "item", name: "Maschinenschnitt 3mm bis 6mm", p: ["15€"] },
    { t: "item", name: "Bart formen", p: ["5€"] },
    { t: "item", name: "Dauerwelle", p: ["60€"] },
    { t: "item", name: "Farbe", p: ["30€"] },
    { t: "item", name: "Blond", p: ["70€"] },
    { t: "item", name: "Farbe + Schneiden", p: ["55€"] },
    { t: "item", name: "Blond + Schneiden", p: ["85€"] },
    { t: "item", name: "Dauerwelle + Schneiden", p: ["85€"] },
    { t: "gap", size: "l" },
    { t: "gap", size: "l" },
    { t: "head", name: "Kinder" },
    { t: "gap", size: "s" },
    { t: "item", name: "von 3 bis 6 Jahren", p: ["15€"] },
    { t: "gap", size: "s" },
    { t: "item", name: "von 7  bis 13 Jahren", p: ["18€"] },
  ],
};

function Slots({ values, n, kind = "price" }: { values?: (string | null)[]; n: number; kind?: "price" | "label" }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={`fg-prices-slot fg-prices-slot--${kind}`}>
          {values?.[i] ?? ""}
        </span>
      ))}
    </>
  );
}

function PriceColumn({ col, idx }: { col: Column; idx: number }) {
  const n = col.slots;
  return (
    <section className={`fg-prices-col fg-prices-col--${idx}`} aria-label={col.title ?? "Damen"}>
      {/* the middle column has no title in the image; the spacer keeps the rows level on desktop */}
      {col.title ? <h2 className="fg-prices-title">{col.title}</h2> : <div className="fg-prices-title fg-prices-title--spacer" aria-hidden="true" />}
      <div className={`fg-prices-list fg-prices-list--${n}`}>
        {col.rows.map((r, i) => {
          switch (r.t) {
            case "gap":
              return <div key={i} className={`fg-prices-gap fg-prices-gap--${r.size ?? "m"}`} aria-hidden="true" />;
            case "head":
              return (
                <div key={i} className="fg-prices-row fg-prices-row--head">
                  <span className="fg-prices-name">
                    <span className="fg-prices-headname">{r.name}</span>
                    {r.extra}
                  </span>
                  <Slots values={r.p} n={n} />
                </div>
              );
            case "sizes":
              return (
                <div key={i} className={`fg-prices-row fg-prices-row--sizes${typeof r.name === "string" ? "" : " fg-prices-row--head"}`}>
                  <span className="fg-prices-name">{r.name}</span>
                  <Slots values={r.labels} n={n} kind="label" />
                </div>
              );
            case "prices":
              return (
                <div key={i} className="fg-prices-row fg-prices-row--under">
                  <span className="fg-prices-name" />
                  <Slots values={r.p} n={n} />
                </div>
              );
            default:
              return (
                <div key={i} className="fg-prices-row">
                  <span className="fg-prices-name">{r.name}</span>
                  {r.p && <Slots values={r.p} n={n} />}
                </div>
              );
          }
        })}
      </div>
    </section>
  );
}

export default function PriceList() {
  return (
    <div className="fg-prices">
      {[DAMEN, DAMEN_2, HERREN].map((col, i) => (
        <PriceColumn key={i} col={col} idx={i + 1} />
      ))}
    </div>
  );
}
