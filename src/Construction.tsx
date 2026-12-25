import { useEffect, useRef, useState } from "react";
import { ArrowDown, RotateCcw, MessageCircle } from "lucide-react";
import "./construction.css";

const labels = [
  ["Land preparation", "மனை தயாரிப்பு", "Aerial view", "மேல்நோக்குப் பார்வை"],
  ["Excavation", "மண் அகழ்வு", "Isometric depth", "ஆழமான முப்பரிமாணப் பார்வை"],
  ["Steel reinforcement", "கம்பி அமைப்பு", "Close 3/4 angle", "நெருக்கமான முக்கால் பார்வை"],
  ["Foundation & plinth", "அடித்தளம் மற்றும் மேடை", "Elevated corner", "உயர்ந்த மூலைப் பார்வை"],
  ["Columns", "தூண்கள்", "Low 3/4 angle", "தாழ்வான முக்கால் பார்வை"],
  ["Beams & slabs", "உத்திரங்கள் மற்றும் தளங்கள்", "Structural frame", "கட்டமைப்புப் பார்வை"],
  ["Rising floors", "மேல்தளங்கள்", "Rising elevation", "உயரும் கோணப் பார்வை"],
  ["Brickwork", "செங்கல் வேலை", "Corner masonry", "முகப்பு மற்றும் பக்கப் பார்வை"],
  ["Architectural details", "சிறப்பு அம்சங்கள்", "Cutaway feature", "சிறப்பு உள்பார்வை"],
  ["Roof & terrace", "கூரை மற்றும் மாடி", "Rooftop angle", "மேல்தளப் பார்வை"],
  ["Water & power preparation", "நீர் மற்றும் மின்வசதி", "Utility close-up", "குழாய் மற்றும் மின் இணைப்பு"],
  ["Cement plaster", "சிமெண்ட் பூச்சு", "Exterior 3/4 view", "வெளிப்புற முக்கால் பார்வை"],
  ["White primer", "வெள்ளை அடிப்பூச்சு", "Smooth exterior", "சீரான வெளிப்புறப் பார்வை"],
  ["Exterior paint", "வெளிப்புற வண்ணம்", "Architectural pan", "நிறப் பூச்சு நகர்வு"],
  ["Finishing", "இறுதிப் பணிகள்", "Street-level view", "தெரு நிலைப் பார்வை"],
  ["Completed photograph", "கட்டிடத்தின் அசல் படம்", "Original photo angle", "அசல் புகைப்படக் கோணம்"],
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
  const slug = directory.match(/project-\d+/)?.[0] || "project-04";

  useEffect(() => {
    if (still) return;
    const controller = new AbortController();
    const img = photo.current!;
    let trigger: { progress: number; kill: () => void } | undefined;
    let dispose3D: (() => void) | undefined;

    async function start() {
      const [gsapMod, stMod] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        img.decode(),
      ]);
      if (controller.signal.aborted) return;

      const gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);

      let draw: ((progress: number) => void) | undefined;

      try {
        const threeMod = await import("./threeDiorama");
        if (controller.signal.aborted) return;
        const diorama = threeMod.createThreeDiorama(canvas.current!, slug);
        dispose3D = diorama.dispose;
        draw = diorama.render;
      } catch {
        // Honest fallback to 2D Canvas sequence when WebGL is unavailable
        const [mod, data] = await Promise.all([
          import("./frames"),
          fetch(directory + "/layers.json", { signal: controller.signal }).then(
            (r) => r.json(),
          ),
        ]);
        if (controller.signal.aborted) return;
        const prepared = new Map<number, HTMLImageElement>();
        const { frames, ...paths } = data;
        draw = mod.renderer(canvas.current!, img, paths, (n) => {
          const bitmap = prepared.get(n);
          return bitmap?.complete && bitmap.naturalWidth ? bitmap : undefined;
        });
      }

      if (controller.signal.aborted || !draw) return;

      let last = -1,
        currentStage = -1;
      function update(p: number) {
        if (last === p) return;
        last = p;
        const progress = Math.min(1, p / 0.97);
        const index = Math.min(15, Math.floor(progress * 16));
        if (index !== currentStage) {
          set(index);
          currentStage = index;
        }
        if (bar.current) bar.current.style.transform = "scaleX(" + progress + ")";
        const photoAlpha =
          progress >= 0.935 ? Math.min(1, (progress - 0.935) / 0.06) : 0;
        img.style.opacity = String(photoAlpha);
        draw!(progress);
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
      dispose3D?.();
    };
  }, [directory, slug, still]);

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

  const activeIdx = still ? 15 : stage;
  const stageLabel =
    !still && stage === 8 && directory.includes("project-02")
      ? t("Parking & lift", "வாகன நிறுத்தம் மற்றும் மின்தூக்கி")
      : !still && stage === 8 && /project-0[58]/.test(directory)
        ? t("Internal staircase", "உள்புறப் படிக்கட்டு")
        : labels[activeIdx][lang];
  const camLabel = labels[activeIdx][lang + 2];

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
          {!still && (
            <span className="cam-tag" aria-hidden="true">
              {camLabel}
            </span>
          )}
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
