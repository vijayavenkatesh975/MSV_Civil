import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, RotateCcw, MessageCircle } from "lucide-react";
import "./construction.css";

const labels = [
  ["Ground & foundation", "நிலம் மற்றும் அடித்தளம்"],
  ["Plinth", "அடித்தள மேடை"],
  ["Columns", "தூண்கள்"],
  ["Frame & floors", "கட்டமைப்பு மற்றும் தளங்கள்"],
  ["Brickwork", "செங்கல் சுவர்கள்"],
  ["Openings & balconies", "கதவுகள், ஜன்னல்கள், பால்கனிகள்"],
  ["Roof & elevation", "கூரை மற்றும் முகப்பு"],
  ["Plaster", "சிமெண்ட் பூச்சு"],
  ["Exterior paint", "வெளிப்புற வண்ணம்"],
  ["Finishing details", "இறுதிக்கட்ட வேலைகள்"],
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
    let trigger: ScrollTrigger | undefined;
    async function start() {
      const [mod, data] = await Promise.all([
        import("./frames"),
        fetch(directory + "/layers.json", { signal: controller.signal }).then(
          (r) => r.json(),
        ),
        img.decode(),
      ]);
      if (controller.signal.aborted) return;
      // Desktop keeps a small sliding window of optional pre-rendered frames.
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
        const index = Math.min(10, Math.floor(progress * 11));
        if (index !== currentStage) {
          preload(index);
          set(index);
          currentStage = index;
        }
        bar.current!.style.transform = "scaleX(" + progress + ")";
        img.style.opacity = progress === 1 ? "1" : "0";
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
  const end = () => {
    const el = wrap.current!;
    return (
      el.getBoundingClientRect().top +
      scrollY +
      (el.offsetHeight - innerHeight) * 0.99
    );
  };
  const skip = () => {
    if (!ready) fail(true);
    else jump(end());
  };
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
          {!still && (
            <button onClick={skip}>
              {t("Skip animation", "அசைவைக் கடக்க")} <ArrowDown />
            </button>
          )}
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
              {!still && String(stage + 1).padStart(2, "0") + " / 11　"}
              {labels[still ? 10 : stage][lang]}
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
                "Concept illustration based on the completed photo. Structural details are illustrative. Scroll to build or reverse.",
                "அசல் படத்தை அடிப்படையாகக் கொண்ட கற்பனை விளக்கம். கட்டமைப்பு விவரங்கள் மாதிரி மட்டுமே. மேலே அல்லது கீழே உருட்டவும்.",
              )}
            </div>
          )}
          {(still || stage === 10) && (
            <a className="pill" href={chat} target="_blank" rel="noopener">
              <MessageCircle />
              {t("Enquire on WhatsApp", "WhatsApp இல் விசாரிக்க")}
            </a>
          )}
          {!ready && !still && (
            <span role="status">
              {t("Preparing illustration…", "தயாராகிறது…")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
