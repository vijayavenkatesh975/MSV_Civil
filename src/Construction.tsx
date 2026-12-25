import { useEffect, useRef, useState } from "react";
import { ArrowDown, RotateCcw, MessageCircle } from "lucide-react";
import "./construction.css";

const labels = [
  ["Land preparation", "மனை தயாரிப்பு"],
  ["Excavation", "மண் அகழ்வு"],
  ["Steel reinforcement", "கம்பி அமைப்பு"],
  ["Foundation & plinth", "அடித்தளம் மற்றும் மேடை"],
  ["Columns", "தூண்கள்"],
  ["Beams & slabs", "உத்திரங்கள் மற்றும் தளங்கள்"],
  ["Rising floors", "மேல்தளங்கள்"],
  ["Brickwork", "செங்கல் வேலை"],
  ["Architectural details", "சிறப்பு அம்சங்கள்"],
  ["Roof", "கூரை"],
  ["Water & power preparation", "நீர் மற்றும் மின்வசதி"],
  ["Cement plaster", "சிமெண்ட் பூச்சு"],
  ["White primer", "வெள்ளை அடிப்பூச்சு"],
  ["Exterior paint", "வெளிப்புற வண்ணம்"],
  ["Finishing", "இறுதிப் பணிகள்"],
  ["Completed photograph", "கட்டிடத்தின் அசல் படம்"],
];

type Props = {
  directory: string;
  name: string;
  fallback: string;
  lang: number;
  reduced: boolean;
  jump: (y: number) => void;
  chat: string;
};

export default function Construction({
  directory,
  name,
  fallback,
  lang,
  reduced,
  jump,
  chat,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    photo = useRef<HTMLImageElement>(null),
    bar = useRef<HTMLDivElement>(null);
  const [stage, set] = useState(0),
    [failed, fail] = useState(false),
    [ready, show] = useState(false);
  const still = reduced || failed;
  const t = (en: string, ta: string) => (lang ? ta : en);

  useEffect(() => {
    if (still) return;
    const controller = new AbortController();
    const img = photo.current!;
    let trigger: { progress: number; kill: () => void } | undefined;
    async function start() {
      const [mod, data, gsapMod, stMod] = await Promise.all([
        import("./frames"),
        fetch(directory + "/layers.json", { signal: controller.signal }).then(
          (r) => r.json(),
        ),
        import("gsap"),
        import("gsap/ScrollTrigger"),
        img.decode(),
      ]);
      if (controller.signal.aborted) return;
      const gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);
      const prepared = new Map<number, HTMLImageElement>();
      const { frames, ...paths } = data;
      const draw = mod.renderer(canvas.current!, img, paths, (n) => {
        const bitmap = prepared.get(n);
        return bitmap?.complete && bitmap.naturalWidth ? bitmap : undefined;
      });
      function preload(index: number) {
        if (innerWidth < 760 || !frames) return;
        for (const key of prepared.keys())
          if (Math.abs(key - index) > 2) prepared.delete(key);
        for (let n = index; n <= index + 2; n++) {
          const file = frames[n - 1];
          if (file && !prepared.has(n)) {
            const bitmap = new Image();
            bitmap.decoding = "async";
            bitmap.src = directory + "/" + file;
            prepared.set(n, bitmap);
          }
        }
      }
      let last = -1,
        currentStage = -1;
      function update(p: number) {
        if (last === p) return;
        last = p;
        const progress = Math.min(1, p / 0.97);
        const index = Math.min(15, Math.floor(progress * 16));
        if (index !== currentStage) {
          preload(index);
          set(index);
          currentStage = index;
        }
        if (bar.current) bar.current.style.transform = "scaleX(" + progress + ")";
        img.style.opacity = progress === 1 ? "1" : "0";
        if (canvas.current)
          canvas.current.style.transform =
            "scale(" + (1 + 0.026 * Math.sin(Math.PI * progress)) + ")";
        draw(progress);
      }
      trigger = ScrollTrigger.create({
        trigger: wrap.current!,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => update(self.progress),
      });
      update(trigger.progress);
      show(true);
    }
    start().catch(() => {
      if (!controller.signal.aborted) {
        img.style.opacity = "1";
        fail(true);
      }
    });
    return () => {
      controller.abort();
      trigger?.kill();
    };
  }, [directory, still]);

  const scrollToStage = (targetStage: number) => {
    const el = wrap.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const span = Math.max(0, el.offsetHeight - innerHeight);
    if (targetStage >= 15) {
      jump(top + span * 0.99);
      return;
    }
    const p = ((targetStage + 0.5) / 16) * 0.97;
    jump(top + span * p);
  };

  const skip = () => {
    if (!ready) fail(true);
    else scrollToStage(15);
  };

  const stageLabel =
    !still && stage === 8 && directory.includes("project-02")
      ? t("Parking & lift", "வாகன நிறுத்தம் மற்றும் மின்தூக்கி")
      : !still && stage === 8 && /project-0[58]/.test(directory)
        ? t("Internal staircase", "உள்புறப் படிக்கட்டு")
        : labels[still ? 15 : stage][lang];

  return (
    <div
      className={"build-story" + (still ? " still" : "")}
      ref={wrap}
      data-stage={stage + 1}
      data-ready={ready}
    >
      <div className="build-pin">
        <div className="build-head">
          <strong>{name}</strong>
          <div className="build-controls">
            <a className="build-jump" href="#project-details">
              {t("Specs", "விவரம்")} ↓
            </a>
            {!still && (
              <button onClick={skip}>
                {t("Skip animation", "அசைவைக் கடக்க")} <ArrowDown />
              </button>
            )}
          </div>
        </div>
        <div className="build-art">
          {!still && <canvas aria-hidden ref={canvas} />}
          <img
            ref={photo}
            fetchPriority="high"
            src={directory + "/completed.jpeg"}
            alt={name}
            onError={(e) => {
              if (!e.currentTarget.src.endsWith(fallback)) {
                fail(true);
                e.currentTarget.src = fallback;
              }
            }}
          />
        </div>
        <div className="build-caption">
          {!still && (
            <div className="build-track">
              <div ref={bar} />
            </div>
          )}
          <div className="build-head">
            <strong aria-live="polite">
              {!still && String(stage + 1).padStart(2, "0") + " / 16　"}
              {stageLabel}
            </strong>
            {!still && (
              <button
                onClick={() =>
                  jump(wrap.current!.getBoundingClientRect().top + scrollY)
                }
              >
                <RotateCcw />
                {t("Replay", "மீண்டும்")}
              </button>
            )}
          </div>
          {!still && (
            <div className="build-note">
              {t(
                "Conceptual construction visualization inspired by the completed project.",
                "அசல் படத்தை அடிப்படையாகக் கொண்ட கற்பனை விளக்கம். கட்டமைப்பு விவரங்கள் மாதிரி மட்டுமே. மேலே அல்லது கீழே உருட்டவும்.",
              )}
            </div>
          )}
          <a className="pill" href={chat} target="_blank" rel="noopener">
            <MessageCircle />
            {t("Enquire on WhatsApp", "WhatsApp இல் விசாரிக்க")}
          </a>
          {!ready && !still && (
            <span role="status">
              {t("Preparing illustration…", "தயாராகிறது…")}
            </span>
          )}
        </div>
        {!still && ready && (
          <nav
            className="build-nav"
            aria-label={t("Construction stages", "கட்டுமானப் படிகள்")}
          >
            {labels.map((pair, i) => (
              <button
                key={i}
                type="button"
                aria-current={stage === i ? "step" : undefined}
                title={String(i + 1).padStart(2, "0") + " · " + pair[lang]}
                onClick={() => scrollToStage(i)}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
