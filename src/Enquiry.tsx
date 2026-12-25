import { useEffect, useState } from "react";
import {
  User,
  MapPin,
  Maximize,
  Building2,
  Sparkles,
  IndianRupee,
  FileText,
  MessageCircle,
  Copy,
  RotateCcw,
  ArrowUp,
  AlertCircle,
} from "lucide-react";
import type { Item } from "./portfolio";

type Opt = [string, string]; // [EN, TA]

const PLOT_AREA_PRESETS: Opt[] = [
  ["", ""],
  ["600 sq. ft.", "600 சதுர அடி"],
  ["800 sq. ft.", "800 சதுர அடி"],
  ["1,000 sq. ft.", "1,000 சதுர அடி"],
  ["1,200 sq. ft. — Half ground", "1,200 சதுர அடி — அரை கிரவுண்ட்"],
  ["1,500 sq. ft.", "1,500 சதுர அடி"],
  ["1,800 sq. ft.", "1,800 சதுர அடி"],
  ["2,000 sq. ft.", "2,000 சதுர அடி"],
  ["2,400 sq. ft. — One ground", "2,400 சதுர அடி — ஒரு கிரவுண்ட்"],
  ["3,000 sq. ft.", "3,000 சதுர அடி"],
  ["Above 3,000 sq. ft.", "3,000 சதுர அடிக்கு மேல்"],
  ["Custom area", "தனிப்பட்ட பரப்பளவு"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const AREA_UNITS: { label: Opt; factorSqFt: number }[] = [
  { label: ["Square feet", "சதுர அடி"], factorSqFt: 1 },
  { label: ["Square metres", "சதுர மீட்டர்"], factorSqFt: 1 / 0.09290304 },
  { label: ["Cents", "சென்ட்"], factorSqFt: 435.6 },
  { label: ["Grounds", "கிரவுண்ட்"], factorSqFt: 2400 },
  { label: ["Acres", "ஏக்கர்"], factorSqFt: 43560 },
];

const DIM_UNITS: Opt[] = [
  ["Feet", "அடி"],
  ["Metres", "மீட்டர்"],
];

const FACING_OPTS: Opt[] = [
  ["", ""],
  ["North", "வடக்கு"],
  ["South", "தெற்கு"],
  ["East", "கிழக்கு"],
  ["West", "மேற்கு"],
  ["North-East", "வடகிழக்கு"],
  ["North-West", "வடமேற்கு"],
  ["South-East", "தென்கிழக்கு"],
  ["South-West", "தென்மேற்கு"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const BUILDING_TYPES: Opt[] = [
  ["", ""],
  ["Individual house", "தனி வீடு"],
  ["Duplex house", "டூப்ளெக்ஸ் வீடு"],
  ["Bungalow", "பங்களா"],
  ["Residential apartment", "அடுக்குமாடிக் குடியிருப்பு"],
  ["Other", "மற்றவை"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const FLOOR_OPTS: Opt[] = [
  ["", ""],
  ["Ground floor only", "தரைத் தளம் மட்டும்"],
  ["Ground + 1 floor (G+1)", "தரை + 1 தளம் (G+1)"],
  ["Ground + 2 floors (G+2)", "தரை + 2 தளங்கள் (G+2)"],
  ["Ground + 3 floors (G+3)", "தரை + 3 தளங்கள் (G+3)"],
  ["Ground + 4 floors (G+4)", "தரை + 4 தளங்கள் (G+4)"],
  ["Custom", "தனிப்பட்ட எண்ணிக்கை"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const BHK_OPTS: Opt[] = [
  ["", ""],
  ["1 BHK", "1 BHK"],
  ["2 BHK", "2 BHK"],
  ["3 BHK", "3 BHK"],
  ["4 BHK", "4 BHK"],
  ["5+ BHK", "5+ BHK"],
  ["Different configuration on each floor", "ஒவ்வொரு தளத்திலும் தனி அமைப்பு"],
  ["Custom", "தனிப்பட்ட அமைப்பு"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const PARKING_OPTS: Opt[] = [
  ["", ""],
  ["No parking required", "வாகன நிறுத்தம் தேவையில்லை"],
  ["Two-wheeler parking", "இருசக்கர வாகன நிறுத்தம்"],
  ["One-car parking", "ஒரு கார் நிறுத்தம்"],
  ["Two-car parking", "இரண்டு கார் நிறுத்தம்"],
  ["Three or more cars", "மூன்று அல்லது அதற்கு மேற்பட்ட கார்கள்"],
  ["Full ground-floor parking", "தரைத் தளம் முழுவதும் வாகன நிறுத்தம்"],
  ["Custom parking requirements", "தனிப்பட்ட வாகன நிறுத்தத் தேவை"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const STAIR_OPTS: Opt[] = [
  ["", ""],
  ["Internal staircase", "உள்புறப் படிக்கட்டு"],
  ["External staircase", "வெளிப்புறப் படிக்கட்டு"],
  ["Both", "இரண்டும்"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const REQ_BOOL_OPTS: Opt[] = [
  ["", ""],
  ["Required", "தேவை"],
  ["Not required", "தேவையில்லை"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const VASTU_OPTS: Opt[] = [
  ["", ""],
  ["Vastu-based planning preferred", "வாஸ்து முறைப்படி திட்டமிடல்"],
  ["Flexible planning", "நெகிழ்வான திட்டமிடல்"],
  ["No specific preference", "குறிப்பிட்ட விருப்பம் இல்லை"],
  ["Not sure yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const BUDGET_OPTS: Opt[] = [
  ["", ""],
  ["Below ₹20 lakh", "₹20 லட்சத்திற்கு கீழ்"],
  ["₹20–30 lakh", "₹20–30 லட்சம்"],
  ["₹30–50 lakh", "₹30–50 லட்சம்"],
  ["₹50–75 lakh", "₹50–75 லட்சம்"],
  ["₹75 lakh–₹1 crore", "₹75 லட்சம் – ₹1 கோடி"],
  ["Above ₹1 crore", "₹1 கோடிக்கு மேல்"],
  ["Custom budget", "தனிப்பட்ட செலவுத் திட்டம்"],
  ["Need an estimate from the engineer", "பொறியாளரிடம் மதிப்பீடு தேவை"],
  ["Prefer not to specify", "குறிப்பிட விரும்பவில்லை"],
];

const TIMELINE_OPTS: Opt[] = [
  ["", ""],
  ["As soon as possible", "விரைவில் தொடங்க வேண்டும்"],
  ["Within 1 month", "1 மாதத்திற்குள்"],
  ["Within 3 months", "3 மாதத்திற்குள்"],
  ["Within 3–6 months", "3–6 மாதத்திற்குள்"],
  ["Within 6–12 months", "6–12 மாதத்திற்குள்"],
  ["After 1 year", "1 வருடத்திற்குப் பிறகு"],
  ["Just exploring options", "தகவல் சேகரிப்பு மட்டுமே"],
  ["Not decided yet", "இன்னும் முடிவு செய்யவில்லை"],
];

const ROOM_OPTS: Opt[] = [
  ["Living room", "வரவேற்பறை"],
  ["Dining room", "உணவருந்தும் அறை"],
  ["Kitchen", "சமையலறை"],
  ["Utility area", "பயன்பாட்டுப் பகுதி"],
  ["Pooja room", "பூஜை அறை"],
  ["Study room", "படிப்பு அறை"],
  ["Home office", "வீட்டு அலுவலகம்"],
  ["Guest bedroom", "விருந்தினர் படுக்கையறை"],
  ["Attached bathroom", "இணைந்த குளியலறை"],
  ["Common bathroom", "பொதுக் குளியலறை"],
  ["Balcony", "பால்கனி"],
  ["Store room", "பொருட்கள் வைப்பறை"],
  ["Other", "மற்றவை"],
];

type FormState = {
  name: string;
  location: string;
  callbackTime: string;
  buildingType: string;
  buildingTypeCustom: string;
  plotAreaPreset: string;
  plotAreaCustom: string;
  plotAreaUnit: number;
  plotLength: string;
  plotWidth: string;
  dimUnit: number;
  facing: string;
  floors: string;
  floorsCustom: string;
  bhk: string;
  bhkCustom: string;
  rooms: string[];
  roomsOther: string;
  parking: string;
  parkingCustom: string;
  staircase: string;
  lift: string;
  terrace: string;
  vastu: string;
  budget: string;
  budgetCustom: string;
  timeline: string;
  notes: string;
};

function initialFromProject(p?: Item): Partial<FormState> {
  if (!p) return {};
  const btMap: Record<string, string> = {
    "Duplex residence": "Duplex house",
    "Duplex bungalow": "Bungalow",
    "Residential apartments": "Residential apartment",
    "Residential building": "Individual house",
  };
  return {
    buildingType: (p.buildingType && btMap[p.buildingType]) || "",
    floors:
      p.floors === 1
        ? "Ground + 1 floor (G+1)"
        : p.floors === 2
          ? "Ground + 2 floors (G+2)"
          : "",
    bhk: p.bhk ? `${p.bhk} BHK` : "",
    parking: p.parking ? "Full ground-floor parking" : "",
    staircase: p.internalStairs ? "Internal staircase" : "",
    lift: p.liftAvailable ? "Required" : "",
    terrace: p.terrace ? "Required" : "",
  };
}

function emptyState(p?: Item): FormState {
  return {
    name: "",
    location: "",
    callbackTime: "",
    buildingType: "",
    buildingTypeCustom: "",
    plotAreaPreset: "",
    plotAreaCustom: "",
    plotAreaUnit: 0,
    plotLength: "",
    plotWidth: "",
    dimUnit: 0,
    facing: "",
    floors: "",
    floorsCustom: "",
    bhk: "",
    bhkCustom: "",
    rooms: [],
    roomsOther: "",
    parking: "",
    parkingCustom: "",
    staircase: "",
    lift: "",
    terrace: "",
    vastu: "",
    budget: "",
    budgetCustom: "",
    timeline: "",
    notes: "",
    ...initialFromProject(p),
  };
}

const PRESET_SQFT: Record<string, number> = {
  "600 sq. ft.": 600,
  "800 sq. ft.": 800,
  "1,000 sq. ft.": 1000,
  "1,200 sq. ft. — Half ground": 1200,
  "1,500 sq. ft.": 1500,
  "1,800 sq. ft.": 1800,
  "2,000 sq. ft.": 2000,
  "2,400 sq. ft. — One ground": 2400,
  "3,000 sq. ft.": 3000,
};

export default function Enquiry({
  t,
  lang,
  planning,
  mode,
  selected,
  inquiry,
  wa,
}: {
  t: (a: string, b: string) => string;
  lang: number;
  planning: boolean;
  mode: number;
  selected?: Item;
  inquiry: string;
  wa: (s: string) => string;
}) {
  const draftKey = `msv_draft_${mode}_${planning ? "p" : "c"}_${selected?.slug || "none"}`;

  const [form, setForm] = useState<FormState>(() => {
    try {
      const raw = sessionStorage.getItem(draftKey);
      if (raw) return { ...emptyState(selected), ...JSON.parse(raw) };
    } catch {}
    return emptyState(selected);
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(draftKey, JSON.stringify(form));
    } catch {}
  }, [draftKey, form]);

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const optLabel = (list: Opt[], enVal: string) =>
    list.find(([en]) => en === enVal)?.[lang] || enVal;

  // Callback-only compact mode
  if (mode === 4) {
    const cbLines = [
      inquiry,
      form.name.trim() && `${t("Customer Name", "வாடிக்கையாளர் பெயர்")}: ${form.name.trim()}`,
      form.callbackTime.trim() &&
        `${t("Preferred Callback Time", "அழைக்க விரும்பும் நேரம்")}: ${form.callbackTime.trim()}`,
    ].filter(Boolean);
    const cbMsg = cbLines.join("\n");

    return (
      <form
        className="enquiry-form"
        id="enquiry-top"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(wa(cbMsg), "_blank", "noopener");
        }}
      >
        <div className="form-section">
          <div className="section-heading">
            <User />
            <h3>
              {t(
                "Callback request · time subject to confirmation",
                "அழைப்புக்கான கோரிக்கை · நேரம் உறுதி செய்யப்பட வேண்டும்",
              )}
            </h3>
          </div>
          <div className="field-grid">
            <label>
              {t("Customer name", "பெயர்")} *
              <input
                required
                maxLength={120}
                pattern=".*\S.*"
                placeholder={t("Enter your name", "உங்கள் பெயரை உள்ளிடவும்")}
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </label>
            <label>
              {t("Preferred callback time", "அழைக்க விரும்பும் நேரம்")}
              <input
                maxLength={120}
                placeholder={t("e.g., Morning 10 AM – 12 PM", "உதா: காலை 10 – 12 மணி")}
                value={form.callbackTime}
                onChange={(e) => set("callbackTime", e.target.value)}
              />
            </label>
          </div>
        </div>

        <div className="preview-box">
          <div className="preview-head">
            <strong>{t("WhatsApp Message Preview", "WhatsApp செய்தி முன்னோட்டம்")}</strong>
          </div>
          <output className="whitespace-pre-wrap break-words">{cbMsg}</output>
          <div className="preview-actions">
            <button type="submit" className="pill">
              <MessageCircle />
              {t("Open WhatsApp", "WhatsApp திறக்க")}
            </button>
          </div>
        </div>
      </form>
    );
  }

  // Calculations for plot area & rectangular estimate
  const lenNum = parseFloat(form.plotLength);
  const widNum = parseFloat(form.plotWidth);
  const hasDims = !Number.isNaN(lenNum) && lenNum > 0 && !Number.isNaN(widNum) && widNum > 0;
  const dimToSqFt = form.dimUnit === 1 ? 10.7639104 : 1;
  const calcSqFt = hasDims ? lenNum * widNum * dimToSqFt : 0;

  let enteredSqFt = 0;
  if (form.plotAreaPreset === "Custom area") {
    const customNum = parseFloat(form.plotAreaCustom);
    if (!Number.isNaN(customNum) && customNum > 0) {
      enteredSqFt = customNum * AREA_UNITS[form.plotAreaUnit].factorSqFt;
    }
  } else if (PRESET_SQFT[form.plotAreaPreset]) {
    enteredSqFt = PRESET_SQFT[form.plotAreaPreset];
  }

  const areaMismatch =
    hasDims &&
    enteredSqFt > 0 &&
    Math.abs(calcSqFt - enteredSqFt) / Math.max(calcSqFt, enteredSqFt) > 0.05;

  // Dynamic WhatsApp message generation
  const buildingTypeText =
    form.buildingType === "Other" && form.buildingTypeCustom.trim()
      ? form.buildingTypeCustom.trim()
      : form.buildingType
        ? optLabel(BUILDING_TYPES, form.buildingType)
        : "";

  const plotAreaText =
    form.plotAreaPreset === "Custom area"
      ? form.plotAreaCustom.trim()
        ? `${form.plotAreaCustom.trim()} ${AREA_UNITS[form.plotAreaUnit].label[lang]}`
        : ""
      : form.plotAreaPreset
        ? optLabel(PLOT_AREA_PRESETS, form.plotAreaPreset)
        : hasDims
          ? `~${Math.round(calcSqFt).toLocaleString("en-IN")} ${t("sq. ft. (estimated)", "சதுர அடி (மதிப்பீடு)")}`
          : "";

  const dimsText = hasDims
    ? `${form.plotLength.trim()} × ${form.plotWidth.trim()} ${DIM_UNITS[form.dimUnit][lang]}`
    : "";

  const floorsText =
    form.floors === "Custom" && form.floorsCustom.trim()
      ? form.floorsCustom.trim()
      : form.floors
        ? optLabel(FLOOR_OPTS, form.floors)
        : "";

  const bhkText =
    (form.bhk === "Custom" || form.bhk === "Different configuration on each floor") &&
    form.bhkCustom.trim()
      ? `${optLabel(BHK_OPTS, form.bhk)} (${form.bhkCustom.trim()})`
      : form.bhk
        ? optLabel(BHK_OPTS, form.bhk)
        : "";

  const parkingText =
    form.parking === "Custom parking requirements" && form.parkingCustom.trim()
      ? form.parkingCustom.trim()
      : form.parking
        ? optLabel(PARKING_OPTS, form.parking)
        : "";

  const budgetText =
    !planning && form.budget === "Custom budget" && form.budgetCustom.trim()
      ? form.budgetCustom.trim()
      : !planning && form.budget
        ? optLabel(BUDGET_OPTS, form.budget)
        : "";

  const roomText =
    planning && form.rooms.length > 0
      ? [
          ...form.rooms.map((r) => optLabel(ROOM_OPTS, r)),
          form.rooms.includes("Other") && form.roomsOther.trim()
            ? form.roomsOther.trim()
            : "",
        ]
          .filter(Boolean)
          .join(", ")
      : "";

  const lines: string[] = [
    inquiry,
    "",
    form.name.trim() && `${t("Customer Name", "பெயர்")}: ${form.name.trim()}`,
    form.location.trim() && `${t("Project Location", "திட்ட இடம்")}: ${form.location.trim()}`,
    buildingTypeText && `${t("Building Type", "கட்டிட வகை")}: ${buildingTypeText}`,
    plotAreaText && `${t("Plot Area", "மனை பரப்பளவு")}: ${plotAreaText}`,
    dimsText && `${t("Plot Dimensions", "மனை அளவுகள்")}: ${dimsText}`,
    form.facing &&
      `${t("Facing Direction", "திசை")}: ${optLabel(FACING_OPTS, form.facing)}`,
    floorsText && `${t("Floors", "தளங்கள்")}: ${floorsText}`,
    bhkText && `${t("Configuration", "அறை அமைப்பு")}: ${bhkText}`,
    roomText && `${t("Room Requirements", "அறை தேவைகள்")}: ${roomText}`,
    parkingText && `${t("Parking", "வாகன நிறுத்தம்")}: ${parkingText}`,
    form.staircase &&
      `${t("Staircase", "படிக்கட்டு")}: ${optLabel(STAIR_OPTS, form.staircase)}`,
    form.lift && `${t("Lift", "மின்தூக்கி")}: ${optLabel(REQ_BOOL_OPTS, form.lift)}`,
    form.terrace &&
      `${t("Terrace", "மொட்டை மாடி")}: ${optLabel(REQ_BOOL_OPTS, form.terrace)}`,
    form.vastu && `${t("Vastu Preference", "வாஸ்து")}: ${optLabel(VASTU_OPTS, form.vastu)}`,
    budgetText && `${t("Approximate Budget", "தோராய செலவுத் திட்டம்")}: ${budgetText}`,
    form.timeline &&
      `${t("Expected Start", "தொடங்கும் காலம்")}: ${optLabel(TIMELINE_OPTS, form.timeline)}`,
    form.notes.trim() &&
      `\n${t("Additional Requirements", "கூடுதல் தேவைகள்")}:\n${form.notes.trim()}`,
    "",
    t("Please let me know the next steps.", "அடுத்த கட்ட விவரங்களைத் தெரிவிக்கவும்."),
  ].filter((x): x is string => Boolean(x));

  const message = lines.join("\n");
  const facingIndex = ["North", "East", "South", "West"].indexOf(form.facing);
  const showStairs =
    form.floors !== "Ground floor only" || form.staircase !== "";

  return (
    <form
      className={"enquiry-form" + (planning ? " planning-form" : "")}
      id="enquiry-top"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(wa(message), "_blank", "noopener");
      }}
    >
      {selected && (
        <div className="prefill-banner">
          <Sparkles />
          <span>
            {t(
              `Prefilled building preferences from ${selected.title}. Update your own plot size, location, and budget freely.`,
              `${selected.ta} அடிப்படையில் விருப்பங்கள் நிரப்பப்பட்டுள்ளன. உங்கள் மனை அளவு, இடம் மற்றும் செலவுத் திட்டத்தை மாற்றிக் கொள்ளலாம்.`,
            )}
          </span>
        </div>
      )}

      {/* 1. Customer information */}
      <div className="form-section">
        <div className="section-heading">
          <User />
          <div>
            <small>01</small>
            <h3>{t("Customer information", "வாடிக்கையாளர் விவரம்")}</h3>
          </div>
        </div>
        <div className="field-grid">
          <label>
            {t("Customer name", "வாடிக்கையாளர் பெயர்")} *
            <input
              required
              maxLength={120}
              pattern=".*\S.*"
              placeholder={t("Enter your name", "உங்கள் பெயரை உள்ளிடவும்")}
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </label>
          <label>
            {t("Project location", "திட்ட இடம்")} *
            <input
              required
              maxLength={120}
              pattern=".*\S.*"
              placeholder={t(
                "Enter your area, city or project location",
                "உங்கள் பகுதி, நகரம் அல்லது இடத்தை உள்ளிடவும்",
              )}
              value={form.location}
              onChange={(e) => set("location", e.target.value)}
            />
          </label>
        </div>
      </div>

      {/* 2. Plot information + Integrated interactive plot preview */}
      <div className="form-section">
        <div className="section-heading">
          <MapPin />
          <div>
            <small>02</small>
            <h3>{t("Plot information", "மனை விவரம்")}</h3>
          </div>
        </div>
        <div className="field-grid">
          <label>
            {t("Plot area", "மனை பரப்பளவு")}
            <select
              value={form.plotAreaPreset}
              onChange={(e) => set("plotAreaPreset", e.target.value)}
            >
              <option value="">{t("Select plot area (optional)", "மனை பரப்பளவைத் தேர்ந்தெடுக்கவும்")}</option>
              {PLOT_AREA_PRESETS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>

          {form.plotAreaPreset === "Custom area" ? (
            <div className="inline-pair">
              <label>
                {t("Custom area value", "பரப்பளவு எண்")}
                <input
                  type="number"
                  step="any"
                  min="0"
                  placeholder={t("e.g., 1650", "உதா: 1650")}
                  value={form.plotAreaCustom}
                  onChange={(e) => set("plotAreaCustom", e.target.value)}
                />
              </label>
              <label>
                {t("Unit", "அலகு")}
                <select
                  value={form.plotAreaUnit}
                  onChange={(e) => set("plotAreaUnit", Number(e.target.value))}
                >
                  {AREA_UNITS.map((u, idx) => (
                    <option key={u.label[0]} value={idx}>
                      {u.label[lang]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : (
            <label>
              {t("Plot facing direction", "மனை நோக்கும் திசை")}
              <select
                value={form.facing}
                onChange={(e) => set("facing", e.target.value)}
              >
                <option value="">{t("Select facing direction", "திசையைத் தேர்ந்தெடுக்கவும்")}</option>
                {FACING_OPTS.slice(1).map(([en, ta]) => (
                  <option key={en} value={en}>
                    {lang ? ta : en}
                  </option>
                ))}
              </select>
            </label>
          )}

          {form.plotAreaPreset === "Custom area" && (
            <label>
              {t("Plot facing direction", "மனை நோக்கும் திசை")}
              <select
                value={form.facing}
                onChange={(e) => set("facing", e.target.value)}
              >
                <option value="">{t("Select facing direction", "திசையைத் தேர்ந்தெடுக்கவும்")}</option>
                {FACING_OPTS.slice(1).map(([en, ta]) => (
                  <option key={en} value={en}>
                    {lang ? ta : en}
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="inline-pair col-span-full">
            <label>
              {t("Plot length", "மனை நீளம்")}
              <input
                type="number"
                step="any"
                min="0"
                placeholder={t("e.g., 40", "உதா: 40")}
                value={form.plotLength}
                onChange={(e) => set("plotLength", e.target.value)}
              />
            </label>
            <label>
              {t("Plot width", "மனை அகலம்")}
              <input
                type="number"
                step="any"
                min="0"
                placeholder={t("e.g., 30", "உதா: 30")}
                value={form.plotWidth}
                onChange={(e) => set("plotWidth", e.target.value)}
              />
            </label>
            <label>
              {t("Dimension unit", "அளவீட்டு அலகு")}
              <select
                value={form.dimUnit}
                onChange={(e) => set("dimUnit", Number(e.target.value))}
              >
                {DIM_UNITS.map((u, idx) => (
                  <option key={u[0]} value={idx}>
                    {u[lang]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {hasDims && (
          <div className="integrated-plot">
            <svg viewBox="0 0 320 175" className="plot" aria-label={t("Preliminary plot preview", "முதற்கட்ட மனை முன்னோட்டம்")}>
              <rect
                x={145 - 68 * (widNum / Math.max(lenNum, widNum))}
                y={88 - 68 * (lenNum / Math.max(lenNum, widNum))}
                width={136 * (widNum / Math.max(lenNum, widNum))}
                height={136 * (lenNum / Math.max(lenNum, widNum))}
                fill="currentColor"
                fillOpacity=".12"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <text x="268" y="24" fill="currentColor" fontSize="13">
                N ↑
              </text>
              <text x="145" y="168" textAnchor="middle" fill="currentColor" fontSize="11">
                {form.plotWidth} {DIM_UNITS[form.dimUnit][lang]} × {form.plotLength} {DIM_UNITS[form.dimUnit][lang]}
              </text>
              {facingIndex >= 0 && (
                <path
                  transform={`rotate(${facingIndex * 90} 145 88)`}
                  d="M145 108V68l-7 9m7-9 7 9"
                  stroke="var(--tone-a)"
                  strokeWidth="2"
                  fill="none"
                />
              )}
            </svg>
            <div className="plot-meta">
              <strong>
                {t(
                  "Estimated rectangular plot area:",
                  "சதுர/செவ்வக மனை மதிப்பீட்டுப் பரப்பு:",
                )}{" "}
                {Math.round(calcSqFt).toLocaleString("en-IN")} {t("sq. ft.", "சதுர அடி")}
                {form.dimUnit === 1 &&
                  ` (${(lenNum * widNum).toFixed(2)} ${t("sq. m.", "ச.மீ.")})`}
              </strong>
              {form.facing && (
                <span>
                  {t("Facing:", "திசை:")} {optLabel(FACING_OPTS, form.facing)}
                </span>
              )}
              <small>
                {t(
                  "Preliminary plot visualization — not an approved building plan.",
                  "முதற்கட்ட மனை முன்னோட்டம் — அங்கீகரிக்கப்பட்ட கட்டிட வரைபடம் அல்ல.",
                )}
              </small>
            </div>
          </div>
        )}

        {areaMismatch && (
          <div className="form-notice" role="status">
            <AlertCircle />
            <span>
              {t(
                `Note: Your rectangular dimensions (${Math.round(calcSqFt).toLocaleString("en-IN")} sq. ft.) differ from your selected plot area (${Math.round(enteredSqFt).toLocaleString("en-IN")} sq. ft.). Both values are preserved for discussion.`,
                `குறிப்பு: நீங்கள் உள்ளிட்ட நீள-அகலப் பரப்பு (${Math.round(calcSqFt).toLocaleString("en-IN")} ச.அடி) தேர்ந்தெடுத்த மனைப் பரப்பளவிலிருந்து (${Math.round(enteredSqFt).toLocaleString("en-IN")} ச.அடி) வேறுபடுகிறது. இரண்டு விவரங்களும் மாற்றப்படாமல் வைக்கப்பட்டுள்ளன.`,
              )}
            </span>
          </div>
        )}
      </div>

      {/* 3. Building requirements */}
      <div className="form-section">
        <div className="section-heading">
          <Building2 />
          <div>
            <small>03</small>
            <h3>{t("Building requirements", "கட்டிடத் தேவைகள்")}</h3>
          </div>
        </div>
        <div className="field-grid">
          <label>
            {t("Building type", "கட்டிட வகை")}
            <select
              value={form.buildingType}
              onChange={(e) => set("buildingType", e.target.value)}
            >
              <option value="">{t("Select building type", "கட்டிட வகையைத் தேர்ந்தெடுக்கவும்")}</option>
              {BUILDING_TYPES.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>

          {form.buildingType === "Other" && (
            <label>
              {t("Specify building type", "கட்டிட வகையைக் குறிப்பிடவும்")}
              <input
                maxLength={100}
                placeholder={t("e.g., Commercial + Residence", "உதா: கடை மற்றும் வீடு")}
                value={form.buildingTypeCustom}
                onChange={(e) => set("buildingTypeCustom", e.target.value)}
              />
            </label>
          )}

          <label>
            {t("Number of floors", "தளங்களின் எண்ணிக்கை")}
            <select
              value={form.floors}
              onChange={(e) => set("floors", e.target.value)}
            >
              <option value="">{t("Select floors (includes ground floor)", "தளங்களைத் தேர்ந்தெடுக்கவும் (தரைத் தளம் உட்பட)")}</option>
              {FLOOR_OPTS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>

          {form.floors === "Custom" && (
            <label>
              {t("Custom floor details", "தள விவரம்")}
              <input
                maxLength={80}
                placeholder={t("e.g., Stilt + 3 floors", "உதா: ஸ்டில்ட் + 3 தளங்கள்")}
                value={form.floorsCustom}
                onChange={(e) => set("floorsCustom", e.target.value)}
              />
            </label>
          )}

          <label>
            {t("BHK requirements", "படுக்கையறை அமைப்பு (BHK)")}
            <select
              value={form.bhk}
              onChange={(e) => set("bhk", e.target.value)}
            >
              <option value="">{t("Select BHK configuration", "BHK அமைப்பைத் தேர்ந்தெடுக்கவும்")}</option>
              {BHK_OPTS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>

          {(form.bhk === "Custom" ||
            form.bhk === "Different configuration on each floor" ||
            form.buildingType === "Residential apartment") && (
            <label>
              {t("Floor-wise / custom BHK note", "தளம் வாரியான / தனிப்பட்ட BHK விவரம்")}
              <input
                maxLength={120}
                placeholder={t(
                  "e.g., Ground: 2 BHK, First: 3 BHK",
                  "உதா: தரைத் தளம் 2 BHK, முதல் தளம் 3 BHK",
                )}
                value={form.bhkCustom}
                onChange={(e) => set("bhkCustom", e.target.value)}
              />
            </label>
          )}
        </div>

        {planning && (
          <div className="rooms-block">
            <span className="rooms-label">
              {t("Additional room requirements (select all that apply)", "கூடுதல் அறை தேவைகள் (தேவையானவற்றைத் தேர்ந்தெடுக்கவும்)")}
            </span>
            <div className="room-chips">
              {ROOM_OPTS.map(([en, ta]) => {
                const active = form.rooms.includes(en);
                return (
                  <button
                    key={en}
                    type="button"
                    aria-pressed={active}
                    className={"chip " + (active ? "active" : "")}
                    onClick={() =>
                      set(
                        "rooms",
                        active
                          ? form.rooms.filter((x) => x !== en)
                          : [...form.rooms, en],
                      )
                    }
                  >
                    {lang ? ta : en}
                  </button>
                );
              })}
            </div>
            {form.rooms.includes("Other") && (
              <label>
                {t("Specify other rooms", "மற்ற அறை விவரம்")}
                <input
                  maxLength={120}
                  placeholder={t("e.g., Home theatre, courtyard", "உதா: முற்றம், நூலகம்")}
                  value={form.roomsOther}
                  onChange={(e) => set("roomsOther", e.target.value)}
                />
              </label>
            )}
          </div>
        )}
      </div>

      {/* 4. Additional facilities */}
      <div className="form-section">
        <div className="section-heading">
          <Maximize />
          <div>
            <small>04</small>
            <h3>{t("Additional facilities", "கூடுதல் வசதிகள்")}</h3>
          </div>
        </div>
        <div className="field-grid">
          <label>
            {t("Parking requirements", "வாகன நிறுத்தத் தேவைகள்")}
            <select
              value={form.parking}
              onChange={(e) => set("parking", e.target.value)}
            >
              <option value="">{t("Select parking preference", "வாகன நிறுத்தத்தைத் தேர்ந்தெடுக்கவும்")}</option>
              {PARKING_OPTS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>

          {form.parking === "Custom parking requirements" && (
            <label>
              {t("Custom parking details", "வாகன நிறுத்த விவரம்")}
              <input
                maxLength={120}
                placeholder={t("e.g., Covered SUV + EV charging", "உதா: கார் + மின்சார சார்ஜிங்")}
                value={form.parkingCustom}
                onChange={(e) => set("parkingCustom", e.target.value)}
              />
            </label>
          )}

          {showStairs && (
            <label>
              {t("Staircase preference", "படிக்கட்டு விருப்பம்")}
              <select
                value={form.staircase}
                onChange={(e) => set("staircase", e.target.value)}
              >
                <option value="">{t("Select staircase type", "படிக்கட்டு வகையைத் தேர்ந்தெடுக்கவும்")}</option>
                {STAIR_OPTS.slice(1).map(([en, ta]) => (
                  <option key={en} value={en}>
                    {lang ? ta : en}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label>
            {t("Lift requirements", "மின்தூக்கி தேவை")}
            <select
              value={form.lift}
              onChange={(e) => set("lift", e.target.value)}
            >
              <option value="">{t("Select lift preference", "மின்தூக்கி விருப்பம்")}</option>
              {REQ_BOOL_OPTS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t("Terrace requirements", "மொட்டை மாடி தேவை")}
            <select
              value={form.terrace}
              onChange={(e) => set("terrace", e.target.value)}
            >
              <option value="">{t("Select terrace preference", "மொட்டை மாடி விருப்பம்")}</option>
              {REQ_BOOL_OPTS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t("Vastu preferences", "வாஸ்து விருப்பம்")}
            <select
              value={form.vastu}
              onChange={(e) => set("vastu", e.target.value)}
            >
              <option value="">{t("Select Vastu preference", "வாஸ்து விருப்பத்தைத் தேர்ந்தெடுக்கவும்")}</option>
              {VASTU_OPTS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* 5. Budget and timeline */}
      <div className="form-section">
        <div className="section-heading">
          <IndianRupee />
          <div>
            <small>05</small>
            <h3>
              {planning
                ? t("Planning timeline", "வரைபட கால அளவு")
                : t("Budget and timeline", "செலவுத் திட்டம் மற்றும் காலம்")}
            </h3>
          </div>
        </div>
        <div className="field-grid">
          {!planning && (
            <>
              <label>
                {t("Approximate budget", "தோராய செலவுத் திட்டம்")}
                <select
                  value={form.budget}
                  onChange={(e) => set("budget", e.target.value)}
                >
                  <option value="">{t("Select budget preference", "செலவுத் திட்டத்தைத் தேர்ந்தெடுக்கவும்")}</option>
                  {BUDGET_OPTS.slice(1).map(([en, ta]) => (
                    <option key={en} value={en}>
                      {lang ? ta : en}
                    </option>
                  ))}
                </select>
              </label>

              {form.budget === "Custom budget" && (
                <label>
                  {t("Custom budget amount", "தனிப்பட்ட செலவுத் தொகை")}
                  <input
                    maxLength={80}
                    placeholder={t("e.g., ₹42 lakh", "உதா: ₹42 லட்சம்")}
                    value={form.budgetCustom}
                    onChange={(e) => set("budgetCustom", e.target.value)}
                  />
                </label>
              )}
            </>
          )}

          <label>
            {planning
              ? t("When do you need the floor plan?", "வரைபடம் எப்போது தேவை?")
              : t(
                  "When would you like to start construction?",
                  "எப்போது கட்டுமானத்தைத் தொடங்க விரும்புகிறீர்கள்?",
                )}
            <select
              value={form.timeline}
              onChange={(e) => set("timeline", e.target.value)}
            >
              <option value="">{t("Select expected timeline", "கால அளவைத் தேர்ந்தெடுக்கவும்")}</option>
              {TIMELINE_OPTS.slice(1).map(([en, ta]) => (
                <option key={en} value={en}>
                  {lang ? ta : en}
                </option>
              ))}
            </select>
          </label>
        </div>
        {!planning && (
          <small className="field-hint">
            {t(
              "Budget selections reflect customer preferences only, not fixed prices or quotations from MSV Construction.",
              "இவை வாடிக்கையாளர் விருப்பங்கள் மட்டுமே; MSV Construction-இன் நிலையான விலைப்பட்டியல் அல்ல.",
            )}
          </small>
        )}
      </div>

      {/* 6. Additional requirements */}
      <div className="form-section">
        <div className="section-heading">
          <FileText />
          <div>
            <small>06</small>
            <h3>{t("Additional requirements", "கூடுதல் தேவைகள்")}</h3>
          </div>
        </div>
        <label className="col-span-full">
          {t("Special notes & design preferences (optional)", "சிறப்பு குறிப்புகள் மற்றும் விருப்பங்கள் (விருப்பமானது)")}
          <textarea
            rows={4}
            maxLength={600}
            placeholder={t(
              "Tell us about any additional rooms, balconies, garden space, special design preferences or other requirements.",
              "கூடுதல் அறைகள், பால்கனி, தோட்ட இடம், சிறப்பு வடிவமைப்பு விருப்பங்கள் அல்லது பிற தேவைகளைப் பகிருங்கள்.",
            )}
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </label>
        <div className="form-reset-row">
          <button
            type="button"
            className="pill glass"
            onClick={() => {
              const clean = emptyState(selected);
              setForm(clean);
              try {
                sessionStorage.removeItem(draftKey);
              } catch {}
            }}
          >
            <RotateCcw />
            {t("Reset Form", "படிவத்தை மீட்டமை")}
          </button>
        </div>
      </div>

      {/* 7. WhatsApp enquiry preview */}
      <div className="preview-box" id="enquiry-preview">
        <div className="preview-head">
          <small>07</small>
          <strong>
            {t(
              "WhatsApp Enquiry Preview • Review before sending",
              "WhatsApp விசாரணை முன்னோட்டம் • அனுப்பும் முன் சரிபார்க்கவும்",
            )}
          </strong>
        </div>
        <output className="whitespace-pre-wrap break-words">{message}</output>
        <div className="preview-actions">
          <a
            className="pill glass"
            href="#enquiry-top"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("enquiry-top")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <ArrowUp />
            {t("Edit Requirements", "விவரங்களைத் திருத்த")}
          </a>
          <button
            type="button"
            className="pill glass"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message);
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
              } catch {}
            }}
          >
            <Copy />
            {copied
              ? t("Copied Message", "செய்தி நகலெடுக்கப்பட்டது")
              : t("Copy Message", "செய்தியை நகலெடு")}
          </button>
          <button type="submit" className="pill">
            <MessageCircle />
            {planning
              ? t("Open Planning Enquiry in WhatsApp", "WhatsApp இல் வரைபட விசாரணையைத் திறக்க")
              : t("Open WhatsApp", "WhatsApp திறக்க")}
          </button>
        </div>
      </div>
    </form>
  );
}
