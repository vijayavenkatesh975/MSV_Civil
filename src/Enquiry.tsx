import { useState } from "react";
export default function Enquiry({
  t,
  planning,
  inquiry,
  wa,
}: {
  t: (a: string, b: string) => string;
  planning: boolean;
  inquiry: string;
  wa: (s: string) => string;
}) {
  const [values, set] = useState<string[]>([]);
  const requiredCount = planning ? 2 : 3;
  const labels = planning
    ? [
        t("Customer name", "பெயர்"),
        t("Project location", "கட்டுமான இடம்"),
        t("Plot length", "நிலத்தின் நீளம்"),
        t("Plot width", "நிலத்தின் அகலம்"),
        t("Plot facing direction", "மனை நோக்கும் திசை"),
        t("Number of floors", "தளங்களின் எண்ணிக்கை"),
        t("Rooms and BHK requirements", "அறைகள் மற்றும் BHK தேவைகள்"),
        t("Parking requirements", "வாகன நிறுத்தத் தேவைகள்"),
        t("Vastu preferences", "வாஸ்து விருப்பங்கள்"),
        t("Additional requirements", "கூடுதல் தேவைகள்"),
      ]
    : [
        t("Name", "பெயர்"),
        t("Construction location", "கட்டுமான இடம்"),
        t("Requirement", "தேவை"),
        t("Plot area (optional)", "நில அளவு (விருப்பம்)"),
        t("Additional information (optional)", "கூடுதல் தகவல் (விருப்பம்)"),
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
      {labels.map((label, i) => (
        <label key={i}>
          {label}
          <input
            required={i < requiredCount}
            maxLength={250}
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
