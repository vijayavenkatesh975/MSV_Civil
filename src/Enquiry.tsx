import { useState } from "react";
export default function Enquiry({
  t,
  planning,
  mode,
  inquiry,
  wa,
}: {
  t: (a: string, b: string) => string;
  planning: boolean;
  mode: number;
  inquiry: string;
  wa: (s: string) => string;
}) {
  const [values, set] = useState<string[]>([]);
  const requiredCount = mode === 4 ? 1 : 2;
  const name = t("Customer name", "பெயர்"),
    location = t("Project location", "கட்டுமான இடம்"),
    time = t("Preferred callback time", "அழைக்க விரும்பும் நேரம்"),
    more = t("Additional requirements", "கூடுதல் தேவைகள்");
  const size = [
    t("Plot length", "நிலத்தின் நீளம்"),
    t("Plot width", "நிலத்தின் அகலம்"),
  ];
  const floors = [
    t("Number of floors", "தளங்களின் எண்ணிக்கை"),
    t("BHK requirements", "படுக்கையறை எண்ணிக்கை"),
  ];
  const park = t("Parking requirements", "வாகன நிறுத்தத் தேவைகள்");
  const labels =
    mode === 4
      ? [name, time]
      : mode === 3
        ? [name, location, t("Consultation needs", "ஆலோசனை விவரம்"), time]
        : mode === 2
          ? [
              name,
              location,
              t("Existing building type", "கட்டிட வகை"),
              t("Renovation needs", "புதுப்பிக்கும் பணிகள்"),
              more,
            ]
          : planning
            ? [
                name,
                location,
                ...size,
                t("Plot facing direction", "மனை நோக்கும் திசை"),
                ...floors,
                t("Room requirements", "அறை விவரம்"),
                park,
                t("Vastu preferences", "வாஸ்து விருப்பங்கள்"),
                more,
              ]
            : [
                name,
                location,
                t("Plot area", "மனை பரப்பளவு"),
                ...size,
                ...floors,
                park,
                t("Budget", "செலவுத் திட்டம்"),
                t("Expected timeline", "எதிர்பார்க்கும் காலம்"),
                more,
              ];
  const message = [
    inquiry,
    ...labels.flatMap((label, i) =>
      values[i]?.trim() ? [label + " – " + values[i].trim()] : [],
    ),
  ].join("\n");
  return (
    <form
      className={planning ? "planning-form" : undefined}
      onSubmit={(e) => {
        e.preventDefault();
        window.open(wa(message), "_blank", "noopener");
      }}
    >
      <strong className="col-span-full">
        {mode === 4
          ? t(
              "Callback request · time subject to confirmation",
              "அழைப்புக்கான கோரிக்கை · நேரம் உறுதி செய்யப்பட வேண்டும்",
            )
          : t(
              "Enter what you know. Include units for measurements.",
              "தெரிந்த விவரங்களை மட்டும் நிரப்புங்கள். அளவுகளுடன் அலகுகளையும் குறிப்பிடுங்கள்.",
            )}
      </strong>
      <datalist id="unknown">
        <option value={t("Not sure yet", "இன்னும் முடிவு செய்யவில்லை")} />
      </datalist>
      {labels.map((label, i) => (
        <label key={i}>
          {label}
          {i < requiredCount ? " *" : ""}
          <input
            required={i < requiredCount}
            list={i >= requiredCount ? "unknown" : undefined}
            maxLength={120}
            pattern={i < requiredCount ? ".*\\S.*" : undefined}
            value={values[i] || ""}
            onChange={(e) => {
              const next = values.slice();
              next[i] = e.target.value;
              set(next);
            }}
          />
        </label>
      ))}
      <button className="pill">
        {planning
          ? t(
              "Open planning enquiry in WhatsApp",
              "WhatsApp இல் விசாரணையைத் திறக்க",
            )
          : t("Open WhatsApp", "WhatsApp திறக்க")}
      </button>
      <output className="col-span-full whitespace-pre-wrap break-words">
        {t(
          "Preview • Review and send in WhatsApp",
          "முன்னோட்டம் • WhatsApp இல் சரிபார்த்து அனுப்பவும்",
        )}
        {"\n\n"}
        {message}
      </output>
    </form>
  );
}
