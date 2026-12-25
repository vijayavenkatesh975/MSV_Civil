import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Share2, MessageCircle, ArrowUpRight } from "lucide-react";
import records from "./projects.json";
import c from "./company.json";

export type Item = (typeof records)[number];
export type Translate = (en: string, ta: string) => string;

export const whatsapp = (msg: string) =>
  "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(msg);

export const title = (p: Item, l: number) => (l ? p.ta : p.title);

export function specs(p: Item, l: number) {
  const t: Translate = (a, b) => (l ? b : a);
  return [
    p.bhk && p.bhk + " BHK",
    (p.areaKind === "land"
      ? t("Land area ", "நிலப் பரப்பு ")
      : t("Area ", "பரப்பளவு ")) +
      p.squareFeet.toLocaleString("en-IN") +
      t(" sq. ft.", " சதுர அடி") +
      (p.areaKind === "land" ? t(" (half ground)", " (அரை கிரவுண்ட்)") : ""),
    p.floors &&
      p.floors +
        t(
          p.floors === 1 ? " floor" : " floors",
          p.floors === 1 ? " தளம்" : " தளங்கள்",
        ),
    p.terrace && t("Terrace", "மொட்டை மாடி"),
    p.internalStairs && t("Internal staircase", "உள்புறப் படிக்கட்டு"),
    p.parking &&
      t("Full ground-floor parking", "தரைத் தளம் முழுவதும் வாகன நிறுத்தம்"),
    p.liftAvailable && t("Lift", "மின்தூக்கி"),
  ]
    .filter(Boolean)
    .join(" · ");
}

export type FeatureCard = {
  id: string;
  label: string;
  value: string;
};

export function projectFeatures(p: Item, l: number): FeatureCard[] {
  const t: Translate = (a, b) => (l ? b : a);
  const items: FeatureCard[] = [];

  if (p.category?.[l] || p.buildingType) {
    items.push({
      id: "type",
      label: t("Building type", "கட்டிட வகை"),
      value: p.category?.[l] || p.buildingType || "",
    });
  }
  if (p.bhk) {
    items.push({
      id: "bhk",
      label: t("Configuration", "அறை அமைப்பு"),
      value: p.bhk + " BHK",
    });
  }
  if (p.squareFeet) {
    items.push({
      id: "area",
      label: p.areaKind === "land" ? t("Land area", "நிலப் பரப்பு") : t("Area", "பரப்பளவு"),
      value:
        p.squareFeet.toLocaleString("en-IN") +
        t(" sq. ft.", " சதுர அடி") +
        (p.areaKind === "land" ? t(" (half ground)", " (அரை கிரவுண்ட்)") : ""),
    });
  }
  if (p.floors) {
    items.push({
      id: "floors",
      label: t("Floor count", "தளங்கள்"),
      value:
        p.floors +
        t(
          p.floors === 1 ? " Floor" : " Floors",
          p.floors === 1 ? " தளம்" : " தளங்கள்",
        ),
    });
  }
  if (p.terrace) {
    items.push({
      id: "terrace",
      label: t("Terrace", "மொட்டை மாடி"),
      value: t("Available", "உள்ளது"),
    });
  }
  if (p.parking) {
    items.push({
      id: "parking",
      label: t("Parking", "வாகன நிறுத்தம்"),
      value: t("Full ground floor", "தரைத் தளம் முழுவதும்"),
    });
  }
  if (p.liftAvailable) {
    items.push({
      id: "lift",
      label: t("Lift", "மின்தூக்கி"),
      value: t("Available", "உள்ளது"),
    });
  }
  if (p.duplex) {
    items.push({
      id: "duplex",
      label: t("Duplex", "டூப்ளெக்ஸ்"),
      value: t("Duplex layout", "டூப்ளெக்ஸ் அமைப்பு"),
    });
  }
  if (p.internalStairs) {
    items.push({
      id: "stairs",
      label: t("Internal staircase", "உள்புறப் படிக்கட்டு"),
      value: t("Available", "உள்ளது"),
    });
  }
  return items;
}

export const summary = (p: Item, l: number) =>
  [title(p, l), specs(p, l), location.origin + "/projects/" + p.slug].join(
    "\n",
  );

export async function share(label: string, url: string) {
  try {
    if (navigator.share) {
      await navigator.share({ title: label, text: label, url });
      return;
    }
  } catch (e) {
    if ((e as Error).name === "AbortError") return;
  }
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    prompt(label, url);
  }
}

export function useSaved() {
  const [ids, set] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.savedMSV);
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  return {
    ids,
    toggle: (id: string) => {
      const next = ids.includes(id)
        ? ids.filter((x) => x !== id)
        : [...ids, id];
      set(next);
      try {
        localStorage.savedMSV = JSON.stringify(next);
      } catch {}
    },
  };
}

export function Actions({
  p,
  l,
  saved,
}: {
  p: Item;
  l: number;
  saved: ReturnType<typeof useSaved>;
}) {
  const [copied, copy] = useState(false);
  const t: Translate = (a, b) => (l ? b : a);
  const url = "/projects/" + p.slug;
  return (
    <div className="actions">
      <Link
        to={url}
        viewTransition={!matchMedia("(prefers-reduced-motion: reduce)").matches}
      >
        {t("View project", "விவரம்")}
        <ArrowUpRight />
      </Link>
      <button
        aria-label={t("Favourite", "விருப்பம்")}
        aria-pressed={saved.ids.includes(p.slug)}
        onClick={() => saved.toggle(p.slug)}
      >
        <Heart />
      </button>
      <button
        aria-label={t("Share", "பகிர்")}
        onClick={async () =>
          copy(!!(await share(title(p, l), location.origin + url)))
        }
      >
        {copied ? t("Copied", "நகல் எடுத்தது") : <Share2 />}
      </button>
      <a
        aria-label="WhatsApp"
        href={whatsapp(
          t(
            "Hello Srinivasan Sir, I would like to build something similar through MSV Construction. Can we discuss it?",
            "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction மூலம் இதே போன்ற கட்டிடம் கட்ட விரும்புகிறேன். இது குறித்து பேசலாமா?",
          ) +
            "\n" +
            summary(p, l),
        )}
      >
        <MessageCircle />
      </a>
    </div>
  );
}

export const modes = [
  ["Full construction", "முழுக் கட்டுமானம்"],
  c.onlinePlanning,
  ["Renovation", "புதுப்பித்தல்"],
  ["Civil engineering consultation", "பொறியியல் ஆலோசனை"],
  ["Request a callback", "திரும்ப அழைக்கக் கோரவும்"],
];
export const enabled = [true, true, c.renovation, c.consultation, true];

export function Selector({ l }: { l: number }) {
  const visible = modes
    .map((pair, i) => ({ pair, i }))
    .filter(({ i }) => enabled[i]);
  return (
    <div className="choices">
      {visible.map(({ pair, i }, idx) => (
        <Link
          key={i}
          to={i === 1 ? "/contact/planning" : "/contact?service=" + i}
        >
          <small>0{idx + 1}</small>
          {pair[l]}
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  );
}
