import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Actions,
  share,
  specs,
  summary,
  title,
  whatsapp,
  useSaved,
} from "./portfolio";
import data from "./projects.json";
import c from "./company.json";
const factors = [1, 1 / 0.09290304, 435.6, 2400, 43560];
const faq = [
  [
    "Can I order just a house plan?",
    "Yes. Choose online planning without a construction contract.",
    "வரைபடம் மட்டும் பெறலாமா?",
    "ஆம். கட்டுமான ஒப்பந்தமின்றி இணையவழி வரைபடச் சேவையைத் தேர்ந்தெடுக்கலாம்.",
  ],
  [
    "Can I enquire from outside Chennai?",
    "Yes. Planning can start remotely. Ask the engineer about construction coverage for your location.",
    "சென்னைக்கு வெளியிலிருந்து விசாரிக்கலாமா?",
    "ஆம். இணையவழியில் திட்டமிடலாம். உங்கள் பகுதியில் கட்டுமானச் சேவை உள்ளதா என விசாரிக்கவும்.",
  ],
  [
    "What will construction cost?",
    "Cost and timing depend on the site, area, drawings and finishes. Share your requirements for a discussion.",
    "செலவு எவ்வளவு?",
    "இடம், பரப்பு, வரைபடம் மற்றும் பொருட்களைப் பொறுத்து செலவும் காலமும் மாறும்.",
  ],
  [
    "Can I build something similar?",
    "Use a project enquiry to share the reference. The layout must suit your site.",
    "இதேபோல் கட்டலாமா?",
    "விரும்பிய திட்டத்தைப் பகிருங்கள். உங்கள் இடத்திற்கு ஏற்ப வடிவமைப்பு மாறும்.",
  ],
  [
    "Can we meet?",
    "Arrange a personal consultation by phone first.",
    "நேரில் சந்திக்கலாமா?",
    "முன்கூட்டியே அழைத்து நேரத்தை முடிவு செய்யுங்கள்.",
  ],
  [
    "What details help with planning?",
    "Start with location, plot dimensions and room needs. Unknown technical details can wait.",
    "என்ன விவரங்கள் தேவை?",
    "இடம், மனை அளவு மற்றும் அறைத் தேவைகளைத் தெரிவிக்கலாம்.",
  ],
  [
    "Can I share an existing plan?",
    "Yes. Attach it in WhatsApp after opening your enquiry.",
    "ஏற்கெனவே உள்ள வரைபடத்தை அனுப்பலாமா?",
    "ஆம். WhatsApp செய்தியில் இணைத்து அனுப்பலாம்.",
  ],
  [
    "Can I revise the drawing?",
    "Agree on revisions, fees and delivery with the engineer.",
    "திருத்தங்கள் செய்யலாமா?",
    "திருத்தங்கள், கட்டணம் மற்றும் காலம் குறித்து பொறியாளரிடம் பேசுங்கள்.",
  ],
  [
    "How do I get in touch?",
    "Call or send a WhatsApp message directly. No form is required.",
    "எப்படித் தொடர்பு கொள்வது?",
    "படிவமின்றி அழைக்கலாம் அல்லது WhatsApp செய்தி அனுப்பலாம்.",
  ],
];
export default function Extras({
  path,
  l,
  saved,
}: {
  path: string;
  l: number;
  saved: ReturnType<typeof useSaved>;
}) {
  const t = (a: string, b: string) => (l ? b : a);
  const [value, V] = useState("2400"),
    [unit, U] = useState(0),
    [length, L] = useState("40"),
    [width, W] = useState("30"),
    [facing, F] = useState(""),
    [checked, C] = useState<string[]>([]),
    [copied, copy] = useState(false);
  const units = l
    ? ["சதுர அடி", "சதுர மீட்டர்", "சென்ட்", "கிரவுண்ட்", "ஏக்கர்"]
    : ["Square feet", "Square metres", "Cents", "Grounds", "Acres"];
  const list = l
    ? [
        "மனை அளவு",
        "இடம்",
        "திசை",
        "தளங்கள்",
        "படுக்கையறைகள்",
        "வாகன நிறுத்தம்",
        "செலவு",
        "ஆவணங்கள்",
        "வரைபடத் தேவைகள்",
      ]
    : [
        "Plot measurements",
        "Location",
        "Facing direction",
        "Floors",
        "Bedrooms",
        "Parking",
        "Budget",
        "Documents",
        "Planning needs",
      ];
  const chosen = data.filter((p) => saved.ids.includes(p.slug));
  const msg = whatsapp(
    t(
      "Hello Srinivasan Sir, I like these projects from MSV Construction:",
      "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction-இன் இந்தத் திட்டங்கள் எனக்குப் பிடித்துள்ளன:",
    ) +
      "\n" +
      chosen.map((p) => summary(p, l)).join("\n\n"),
  );
  const directions = l
    ? ["வடக்கு", "கிழக்கு", "தெற்கு", "மேற்கு"]
    : ["North", "East", "South", "West"];
  return (
    <section className="extras">
      <small>MSV / {t("Customer resources", "வாடிக்கையாளர் வசதிகள்")}</small>
      {path === "/faq" ? (
        <>
          <h2>{t("Common questions", "அடிக்கடி கேட்கப்படும் கேள்விகள்")}</h2>
          {faq.map((pair) => (
            <details className="journey" key={pair[0]}>
              <summary>{pair[2 * l]}</summary>
              <p>{pair[2 * l + 1]}</p>
            </details>
          ))}
        </>
      ) : path === "/shortlist" ? (
        <>
          <h2>{t("Your shortlist", "உங்கள் விருப்பங்கள்")}</h2>
          {chosen.length ? (
            <a href={msg} className="pill">
              {t("Share shortlist via WhatsApp", "WhatsApp மூலம் பகிருங்கள்")}
            </a>
          ) : (
            <p>
              {t(
                "Tap a heart on a project to save it here on this device.",
                "திட்டத்தில் இதயக் குறியைத் தொட்டால் இந்தச் சாதனத்தில் சேமிக்கப்படும்.",
              )}
            </p>
          )}
          <div className="tiles">
            {chosen.map((p) => (
              <article key={p.slug}>
                <img
                  width={640}
                  height={
                    (p as (typeof data)[number] & { smallHeight?: number })
                      .smallHeight || 640
                  }
                  src={p.small}
                  alt={title(p, l)}
                />
                <strong>{title(p, l)}</strong>
                {specs(p, l)}
                <Actions p={p} l={l} saved={saved} />
              </article>
            ))}
          </div>
        </>
      ) : path === "/contact-card" ? (
        <>
          <div className="business">
            <div>
              <img src="/mark.svg" width="58" height="58" alt="" />
              <h2>{c.brand}</h2>
              {c.photo && (
                <img src={c.photo} width="110" height="110" alt={c.name} />
              )}
              {c.name && (
                <div className="card-engineer">
                  <strong>{c.name}</strong>
                  <span>{c.role?.[l] || t("Civil Engineer | MSV Construction", "கட்டிடப் பொறியாளர் | MSV Construction")}</span>
                </div>
              )}
              <p>
                {[...c.services, c.onlinePlanning]
                  .map((pair) => pair[l])
                  .join(" · ")}
              </p>
              <strong>{c.phone}</strong>
            </div>
            <img
              width="170"
              height="170"
              src="/qr.png"
              alt={t("Scan to visit the website", "இணையதளத்திற்கான QR குறியீடு")}
            />
          </div>
          <div className="choices">
            <a href={"tel:" + c.phone}>{t("Call", "அழைக்க")}</a>
            <a
              href={whatsapp(
                t(
                  "Hello Srinivasan Sir, I would like to discuss a construction or planning requirement with MSV Construction.",
                  "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction மூலம் கட்டுமானம் அல்லது வரைபடத் தேவை குறித்துப் பேச விரும்புகிறேன்.",
                ),
              )}
            >
              WhatsApp
            </a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(c.phone);
                  copy(true);
                  setTimeout(() => copy(false), 2500);
                } catch {
                  prompt(c.brand, c.phone);
                }
              }}
            >
              {copied ? "✓ " + t("Copied", "நகலெடுத்தது") : t("Copy number", "எண்ணை நகலெடு")}
            </button>
            <a download href="/MSV.vcf">
              {t("Save contact (.vcf)", "தொடர்பைச் சேமிக்க")}
            </a>
            <button
              onClick={async () => {
                if (await share(c.brand, location.href))
                  alert(t("Link copied", "இணைப்பு நகலெடுக்கப்பட்டது"));
              }}
            >
              {t("Share card", "பகிருங்கள்")}
            </button>
            <a download href="/MSV.png">
              {t("Download card", "அட்டையைப் பதிவிறக்க")}
            </a>
          </div>
        </>
      ) : (
        <>
          <h2>{t("Planning tools", "திட்டமிடல் கருவிகள்")}</h2>
          <div className="tiles">
            <article>
              <strong>{t("Land converter", "நில அளவு மாற்றி")}</strong>
              <label>
                {t("Area", "பரப்பளவு")}
                <input
                  type="number"
                  min="0"
                  value={value}
                  onChange={(e) => V(e.target.value)}
                />
              </label>
              <select
                aria-label={t("Unit", "அலகு")}
                value={unit}
                onChange={(e) => U(+e.target.value)}
              >
                {units.map((u, i) => (
                  <option key={u} value={i}>
                    {u}
                  </option>
                ))}
              </select>
              {value &&
                +value >= 0 &&
                units.map((u, i) => (
                  <div key={u}>
                    {u}{" "}
                    <b>
                      {((+value * factors[unit]) / factors[i]).toLocaleString(
                        "en-IN",
                        { maximumFractionDigits: 6 },
                      )}
                    </b>
                  </div>
                ))}
            </article>
            <article>
              <strong>{t("Plot preview", "மனை முன்னோட்டம்")}</strong>
              <label>
                {t("Length (ft)", "நீளம் (அடி)")}
                <input
                  type="number"
                  min="0"
                  value={length}
                  onChange={(e) => L(e.target.value)}
                />
              </label>
              <label>
                {t("Width (ft)", "அகலம் (அடி)")}
                <input
                  type="number"
                  min="0"
                  value={width}
                  onChange={(e) => W(e.target.value)}
                />
              </label>
              <select
                aria-label={t("Facing", "திசை")}
                value={facing}
                onChange={(e) => F(e.target.value)}
              >
                <option value="">
                  {t("Facing unknown", "திசை தெரியவில்லை")}
                </option>
                {directions.map((d, i) => (
                  <option key={d} value={i}>
                    {d}
                  </option>
                ))}
              </select>
              {+length > 0 && +width > 0 && (
                <>
                  <svg viewBox="0 0 300 182" className="plot">
                    <rect
                      x={135 - 76 * (+width / Math.max(+length, +width))}
                      y={90 - 76 * (+length / Math.max(+length, +width))}
                      width={152 * (+width / Math.max(+length, +width))}
                      height={152 * (+length / Math.max(+length, +width))}
                      fill="currentColor"
                      fillOpacity=".12"
                      stroke="currentColor"
                    />
                    <text x="255" y="24" fill="currentColor">
                      N ↑
                    </text>
                    {facing !== "" && (
                      <path
                        transform={"rotate(" + Number(facing) * 90 + " 135 90)"}
                        d="M135 112V68l-8 10m8-10 8 10"
                        stroke="currentColor"
                        fill="none"
                      />
                    )}
                  </svg>
                  <output>
                    {length} × {width} = {+length * +width} {units[0]}
                  </output>
                </>
              )}
              <small>
                {t(
                  "Preliminary only. No building approval.",
                  "முன்னோட்டம் மட்டும். அங்கீகரிக்கப்பட்ட வரைபடம் அல்ல.",
                )}
              </small>
            </article>
          </div>
          <h3>{t("Construction checklist", "கட்டுமானப் பட்டியல்")}</h3>
          <div className="checks">
            {list.map((item, i) => (
              <label key={i}>
                <input
                  type="checkbox"
                  checked={!!checked[i]}
                  onChange={(e) => {
                    const a = checked.slice();
                    a[i] = e.target.checked ? t("Discuss", "பேச வேண்டும்") : "";
                    C(a);
                  }}
                />
                {item}
                <input
                  value={checked[i] || ""}
                  placeholder={t("Add details", "விவரம்")}
                  onChange={(e) => {
                    const a = checked.slice();
                    a[i] = e.target.value;
                    C(a);
                  }}
                />
              </label>
            ))}
          </div>
          <a
            className="pill"
            href={whatsapp(
              [
                t(
                  "Hello Srinivasan Sir, here are my construction checklist requirements for MSV Construction:",
                  "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction-க்கான எனது கட்டுமானத் தேவைப் பட்டியல்:",
                ),
                ...list.flatMap((name, i) =>
                  checked[i]?.trim() ? [name + " – " + checked[i]] : [],
                ),
              ].join("\n"),
            )}
          >
            {t("Share requirements", "தேவைகளைப் பகிருங்கள்")}
          </a>
        </>
      )}
      <div className="choices">
        <Link to="/#projects">{t("View projects", "திட்டங்கள்")} ↗</Link>
        <Link to="/contact">{t("Contact", "தொடர்பு")} ↗</Link>
        <a download href="/portfolio.pdf">
          {t("Download portfolio", "திட்டங்களைப் பதிவிறக்க")} ↓
        </a>
      </div>
    </section>
  );
}
