import { useState } from "react";
export default function Enquiry({
  t,
  inquiry,
  wa,
}: {
  t: (a: string, b: string) => string;
  inquiry: string;
  wa: (s: string) => string;
}) {
  const [values, set] = useState<string[]>([]);
  const labels = [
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
      onSubmit={(e) => {
        e.preventDefault();
        window.open(wa(message), "_blank", "noopener");
      }}
    >
      {labels.map((label, i) => (
        <label key={i}>
          {label}
          <input
            required={i < 3}
            maxLength={250}
            pattern={i < 3 ? ".*\\S.*" : undefined}
            value={values[i] || ""}
            onChange={(e) => {
              const next = values.slice();
              next[i] = e.target.value;
              set(next);
            }}
          />
        </label>
      ))}
      <button className="pill">{t("Open WhatsApp", "WhatsApp திறக்க")}</button>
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
