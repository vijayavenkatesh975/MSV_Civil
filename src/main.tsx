import Construction from "./Construction";
import Stage from "./Stage";

const Enquiry = React.lazy(() => import("./Enquiry"));
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  RouterProvider,
  createBrowserRouter,
  Link,
  useLocation,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  Menu,
  X,
  Phone,
  MessageCircle,
  Maximize2,
  Share2,
  Layers,
  BedDouble,
  CalendarDays,
  Ruler,
  House,
  Building2,
  DraftingCompass,
  HardHat,
  Hammer,
  Calculator,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Zoom, Keyboard, Navigation, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/zoom";
import "swiper/css/navigation";
import "@fontsource-variable/manrope";
import "lenis/dist/lenis.css";
import "./style.css";
import "./motion.css";
import c from "./company.json";
import data from "./projects.json";
import { motion } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
type Entry = {
  animation?: string;
  specifications?: { label: [string, string]; value: [string, string] }[];
  milestones?: { date: string; title: [string, string] }[];
  story?: [string, string];

  exterior?: [string, string][];
  example?: { floors: number; bhk: number };
  images: string[];
  id?: string;
  title?: string;
  small?: string;
  width?: number;
  buildingType?: string;
  bhk?: string;
  plotArea?: string;
  builtUpArea?: string;
  liftAvailable?: boolean;
  completionYear?: number;
  slug?: string;
  name?: string;
  category?: string[];
  sample?: boolean;
  location?: string;
  year?: number;
  plot?: string;
  area?: string;
  floors?: number;
  description?: string;
};
const projects = (data as unknown as Entry[]).map((p, i) => ({
  ...p,
  name: p.title || p.name || "Project " + String(i + 1).padStart(2, "0"),
  slug: p.id || p.slug || "project-" + (i + 1),
  category: p.category || [],
}));
function responsive(p: Entry, src: string) {
  return p.small && src === p.images[0] && p.width
    ? p.small + " 640w, " + src + " " + p.width + "w"
    : undefined;
}
const steps = [
  [
    "Consultation",
    "ஆலோசனை",
    "Discuss the site, budget and how you want to use the space.",
    "தேவைகள் மற்றும் செலவுத் திட்டத்தைப் பேசுவோம்.",
  ],
  [
    "Site assessment",
    "தள ஆய்வு",
    "Review access, boundaries, levels and soil conditions.",
    "எல்லை, நில மட்டம் மற்றும் மண் தன்மையை ஆய்வு செய்வோம்.",
  ],
  [
    "Planning & design",
    "திட்டமிடல்",
    "Refine the layout and coordinate structural drawings.",
    "வீட்டு அமைப்பு மற்றும் கட்டமைப்பு வரைபடங்களை உருவாக்குவோம்.",
  ],
  [
    "Budgeting",
    "மதிப்பீடு",
    "Compare materials and itemise costs by stage.",
    "ஒவ்வொரு கட்டத்திற்கும் செலவைக் கணக்கிடுவோம்.",
  ],
  [
    "Construction",
    "கட்டுமானம்",
    "Coordinate trades from the foundation to the final finishes.",
    "அடித்தளம் முதல் இறுதிப் பணிகள் வரை ஒருங்கிணைப்போம்.",
  ],
  [
    "Quality inspection",
    "தர ஆய்வு",
    "Check finishes and installations against the agreed plans.",
    "திட்டப்படி பணிகளைச் சரிபார்ப்போம்.",
  ],
  [
    "Handover",
    "ஒப்படைப்பு",
    "Walk through the building and review maintenance documents.",
    "கட்டிடத்தையும் பராமரிப்பு ஆவணங்களையும் ஒப்படைப்போம்.",
  ],
];
const num = (n: number) => String(n).padStart(2, "0");
function App() {
  const { pathname: raw, hash, key, search } = useLocation();
  const pathname = raw.replace(/\/$/, "") || "/";
  const planning = pathname === "/contact/planning";
  const smooth = useRef<Lenis | null>(null);
  const isContact = planning || pathname === "/contact";
  const selected = isContact
    ? projects.find(
        (p) => p.slug === new URLSearchParams(search).get("project"),
      )
    : undefined;
  const project = projects.find((p) => pathname === "/projects/" + p.slug);
  const [lang, L] = useState(() => {
      try {
        return Number(localStorage.language === "ta");
      } catch {
        return 0;
      }
    }),
    [light, T] = useState(root.dataset.theme === "light"),
    [open, O] = useState(false),
    [index, I] = useState(
      Math.max(
        0,
        projects.findIndex((p) => p.slug === c.hero),
      ),
    ),
    [filter, F] = useState(""),
    [step, S] = useState(0),
    [zoom, Z] = useState(-1),
    [shared, H] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = (en: string, ta: string) => (lang ? ta : en);
  const hero = projects[index],
    gallery = project ? [project] : projects;
  const photos = gallery.flatMap((p) =>
    p.images.map((src, i) => ({ src, p, i })),
  );
  const sample = t("Sample", "மாதிரி");
  const nav = ["Home", "Projects", "Services", "About", "Contact"];
  const link = (id: string) =>
    id === "Contact" ? "/contact" : "/#" + id.toLowerCase();
  const wa = (message: string) =>
    "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(message);
  const inquiry = planning
    ? t(
        "Hello MSV Construction, I need architectural drawings or a 2D floor plan only. Could we discuss this online?",
        "வணக்கம் MSV Construction, எனக்கு கட்டிட வரைபடம் அல்லது 2D தள வரைபடம் மட்டும் தேவை. இணையவழியில் இது குறித்துப் பேசலாமா?",
      )
    : t(
        "Hello MSV Construction, I would like to discuss a construction project. When would be a good time to speak by phone?",
        "வணக்கம் MSV Construction, கட்டுமானப் பணி பற்றிப் பேச விரும்புகிறேன். எப்போது தொலைபேசியில் பேசலாம்?",
      ) +
      (selected
        ? "\n" +
          t(
            "I liked this project and would like to discuss a similar build",
            "இதே போன்ற கட்டிடம் குறித்து பேச விரும்புகிறேன்",
          ) +
          " – " +
          selected.name +
          "\n" +
          location.origin +
          "/projects/" +
          selected.slug
        : "");
  useEffect(() => {
    root.lang = lang ? "ta" : "en";
    root.dataset.theme = light ? "light" : "dark";
    try {
      localStorage.language = root.lang;
      localStorage.theme = root.dataset.theme;
    } catch {}
  }, [lang, light]);
  useEffect(() => {
    O(false);
    H(false);
    Z(-1);
    document.title =
      (planning
        ? c.onlinePlanning[lang]
        : isContact
          ? t("Contact", "தொடர்பு")
          : project?.name || t("Civil Engineering", "கட்டிடப் பொறியியல்")) +
      " | " +
      c.brand;
    const target = document.getElementById(hash.slice(1));
    if (target && !reduced) {
      const el = target.querySelector("h2,.intro");
      const frames: Record<string, Keyframe> = {
        home: { transform: "scale(.92)" },
        projects: { transform: "translateX(-6%)" },
        services: { clipPath: "inset(0 100% 0 0)" },
        about: { transform: "perspective(700px) rotateX(-45deg)" },
      };
      el?.animate(
        [
          { opacity: 0, ...frames[target.id] },
          { opacity: 1, transform: "none", clipPath: "inset(0)" },
        ],
        { duration: 750, easing: "ease-out" },
      );
    }
    if (!target) window.scrollTo(0, 0);
    if (reduced) {
      target?.scrollIntoView();
      return;
    }
    const lenis = new Lenis({ anchors: true });
    smooth.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (s: number) => lenis.raf(s * 1000);
    gsap.ticker.add(tick);
    if (target) lenis.scrollTo(target, { force: true });
    const ctx = gsap.context(() => {
      if (document.querySelector(".elevation"))
        gsap.fromTo(
          ".elevation path",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            stagger: 0.32,
            ease: "none",
            duration: 1,
            scrollTrigger: {
              trigger: ".elevation",
              start: "top 96%",
              end: "bottom 62%",
              scrub: 0.35,
            },
          },
        );

      const counter = document.querySelector(".counter");
      if (counter)
        gsap.fromTo(
          counter,
          { innerText: 0 },
          {
            innerText: c.experience,
            snap: { innerText: 1 },
            duration: 1.2,
            scrollTrigger: { trigger: counter, start: "top 95%" },
          },
        );
      gsap.utils.toArray<HTMLElement>("section figure").forEach((el) =>
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.75,
          scrollTrigger: { trigger: el, start: "top 110%", once: true },
        }),
      );

      gsap.utils.toArray<HTMLElement>("section h2, .reveal").forEach((el) =>
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          scrollTrigger: { trigger: el, start: "top 96%" },
        }),
      );
      if (document.querySelector(".scene"))
        gsap.to(".scene", {
          yPercent: 4,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
    });
    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      smooth.current = null;
    };
  }, [key]);
  const ambient = useRef<HTMLDivElement>(null);
  const pointer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const header = document.querySelector("header")!;
    const native = CSS.supports("animation-timeline: scroll(root block)");
    const layers = ambient.current!.children;
    let limit = 1,
      last = -1;
    function scroll() {
      const y = Math.max(0, window.scrollY);
      const phase = Math.floor(y / 180);
      if (phase !== last) {
        last = phase;
        if (!reduced) {
          root.style.setProperty("--wave", String(Math.sin(phase * 0.4)));
          root.style.setProperty("--hue", String(220 + phase * 16));
        }
      }
      if (root.classList.contains("down") !== y > 45)
        root.classList.toggle("down", y > 45);
      if (native) return;
      const progress = Math.min(1, y / limit);
      header.style.setProperty("--progress", String(progress));
      if (!reduced) {
        const cycle = (progress * 6) % 3;
        (layers[1] as HTMLElement).style.opacity = String(
          Math.min(1, cycle, 3 - cycle),
        );
        (layers[2] as HTMLElement).style.opacity = String(
          Math.max(0, 1 - Math.abs(cycle - 2)),
        );
      }
    }
    function measure() {
      limit = Math.max(1, root.scrollHeight - innerHeight);
      scroll();
    }
    measure();
    window.addEventListener("scroll", scroll, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, [pathname]);
  function hidePointer() {
    if (pointer.current) pointer.current.style.opacity = "0";
  }
  const origin = useRef([0, 0]);
  function changeStage(next: number) {
    const i = (next + steps.length) % steps.length;
    S(i);
    const tab = document.querySelectorAll<HTMLElement>("#process .row")[i];
    const strip = tab?.parentElement;
    if (strip && strip.scrollWidth > strip.clientWidth)
      strip.scrollTo({
        left:
          strip.scrollLeft +
          tab.getBoundingClientRect().left -
          strip.getBoundingClientRect().left +
          (tab.offsetWidth - strip.clientWidth) / 2,
        behavior: reduced ? "instant" : "smooth",
      });
  }
  const go = (d: number) => I((index + d + projects.length) % projects.length);
  const touch = useRef(0);
  const contact = (
    <>
      {c.phone && (
        <a href={"tel:" + c.phone}>
          <Phone />
          {t("Call now", "அழைக்க")}
        </a>
      )}
      {c.whatsapp && (
        <a href={wa(inquiry)}>
          <MessageCircle />
          WhatsApp
        </a>
      )}
    </>
  );
  return (
    <div
      onPointerLeave={hidePointer}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") hidePointer();
      }}
      onPointerMove={(e) => {
        if (!reduced && e.pointerType === "mouse") {
          const el = (e.target as HTMLElement).closest<HTMLElement>(".pill");
          if (el) {
            const r = el.getBoundingClientRect();
            el.style.translate =
              (e.clientX - r.left - r.width / 2) * 0.09 +
              "px " +
              (e.clientY - r.top - r.height / 2) * 0.16 +
              "px";
            el.onpointerleave = () => (el.style.translate = "");
          }
          if (pointer.current) {
            pointer.current.style.opacity = "0.38";
            pointer.current.style.transform =
              "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
          }
          document
            .querySelector<HTMLElement>(".scene")
            ?.style.setProperty(
              "--pan",
              (e.clientX / innerWidth - 0.5) * 14 + "px",
            );
        }
      }}
    >
      <div aria-hidden="true" className="ambient" ref={ambient}>
        <div />
        <div />
        <div />
      </div>
      <div aria-hidden="true" className="pointer-light" ref={pointer} />
      <header className={open || pathname !== "/" ? "solid" : ""}>
        <Link className="brand" to="/#home">
          <svg width="39" height="40" viewBox="0 0 40 40" fill="currentColor">
            <path d="M1 36V14L20 3v7L7 18v18z" />
            <path d="M11 36V20l9-6v22h-5V23l-1 1v12z" />
            <path d="M24 36V4l14 9v23h-6V16l-3-2v22z" />
          </svg>
          <span>
            {c.brand.split(" ")[0]}
            <span>{c.brand.split(" ").slice(1).join(" ")}</span>
          </span>
        </Link>
        <nav className={open ? "show" : ""}>
          {nav.map((n, i) => (
            <Link
              key={n}
              className={
                (isContact && n === "Contact") ||
                (pathname === "/" && (hash || "#home") === link(n).slice(1))
                  ? "active"
                  : ""
              }
              to={link(n)}
              onClick={() => O(false)}
            >
              {lang
                ? ["முகப்பு", "திட்டங்கள்", "சேவைகள்", "அறிமுகம்", "தொடர்பு"][i]
                : n}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={() => L(1 - lang)}>{t("தமிழ்", "EN")}</button>
          <button
            className="round"
            aria-label="Theme"
            onClick={() => T(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <Link className="pill quote" to="/contact">
            {t("Get in touch", "தொடர்பு கொள்ள")}
            <ArrowUpRight />
          </Link>
          <button
            className="hamb"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => O(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main key={pathname}>
        {!isContact && (
          <>
            {pathname === "/" ? (
              <>
                <div
                  className="hero"
                  id="home"
                  onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
                  onTouchEnd={(e) => {
                    const d = touch.current - e.changedTouches[0].clientX;
                    if (Math.abs(d) > 65) go(Math.sign(d));
                  }}
                >
                  <div className="scene">
                    <img
                      key={hero.slug}
                      fetchPriority="high"
                      srcSet={responsive(hero, hero.images[0])}
                      sizes="(max-width:800px) 100vw, 46vw"
                      src={hero.images[0]}
                      alt={hero.name}
                    />
                  </div>
                  <div className="intro">
                    <small>
                      <i />
                      {t(
                        "Independent civil engineer",
                        "சுயாதீன கட்டிடப் பொறியாளர்",
                      )}
                    </small>
                    <h1>
                      {t("Built with precision.", "துல்லியமான")}
                      <br />
                      <em>{t("Designed to last.", "கட்டுமானம்.")}</em>
                    </h1>
                    <p>
                      {t(
                        "From the first sketch to the final handover, build your home with a civil engineer by your side.",
                        "முதல் வரைபடம் முதல் இறுதி ஒப்படைப்பு வரை உங்களுடன் ஒரு கட்டிடப் பொறியாளர்.",
                      )}
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      <Link className="pill" to="/#projects">
                        {t("Explore our projects", "திட்டங்கள்")}
                        <ArrowUpRight />
                      </Link>
                      <Link className="pill glass" to="/contact">
                        <Phone />
                        {t("Talk to our engineer", "பேசலாம்")}{" "}
                      </Link>
                    </div>
                  </div>
                  <div className="rail">
                    <div className="flex items-center gap-3">
                      <button
                        className="round"
                        aria-label="Previous"
                        onClick={() => go(-1)}
                      >
                        <ArrowLeft />
                      </button>
                      <button
                        className="round"
                        aria-label="Next"
                        onClick={() => go(1)}
                      >
                        <ArrowRight />
                      </button>
                      {num(index + 1)}
                      <span className="track">
                        <b
                          style={{
                            width: ((index + 1) * 100) / projects.length + "%",
                          }}
                        />
                      </span>
                      {num(projects.length)}
                    </div>
                    <a className="scroll" href="#projects">
                      <ArrowDown />
                      {t("Scroll to explore", "கீழே செல்ல")}
                    </a>
                    <Link to={"/projects/" + hero.slug}>
                      <div>
                        {hero.sample && (
                          <small>
                            {sample} · {hero.category[lang]}
                          </small>
                        )}
                        <strong>{hero.name}</strong>
                      </div>
                      <ArrowUpRight />
                    </Link>
                  </div>
                </div>
                <section id="projects">
                  <small>01 / {t("Portfolio", "தொகுப்பு")}</small>
                  <h2>{t("Selected projects", "தேர்ந்த திட்டங்கள்")}</h2>
                  {projects.some((p) => p.category[0]) && (
                    <div className="flex flex-wrap gap-2 mb-8">
                      {[
                        "",
                        ...new Set(
                          projects.map((p) => p.category[0]).filter(Boolean),
                        ),
                      ].map((f) => (
                        <button
                          key={f}
                          className={"pill " + (filter === f ? "" : "glass")}
                          onClick={() => F(f)}
                        >
                          {projects.find((p) => p.category[0] === f)?.category[
                            lang
                          ] || t("All", "அனைத்தும்")}
                        </button>
                      ))}
                    </div>
                  )}
                  <Swiper
                    speed={reduced ? 0 : 500}
                    key={filter}
                    modules={[Mousewheel, Navigation]}
                    navigation
                    mousewheel={{ forceToAxis: true }}
                    grabCursor
                    spaceBetween={24}
                    slidesPerView={1.12}
                    breakpoints={{ 850: { slidesPerView: 2.22 } }}
                  >
                    {projects
                      .filter((p) => !filter || p.category[0] === filter)
                      .map((p) => (
                        <SwiperSlide key={p.slug}>
                          <Link
                            viewTransition={!reduced}
                            to={"/projects/" + p.slug}
                          >
                            <figure style={{ viewTransitionName: p.slug }}>
                              {" "}
                              <img
                                loading="lazy"
                                srcSet={responsive(p, p.images[0])}
                                sizes="(max-width:800px) 95vw, 40vw"
                                src={p.images[0]}
                                alt={p.name}
                              />
                            </figure>
                            <h3>
                              {p.name}
                              <ArrowUpRight />
                            </h3>
                            <small>
                              {p.sample && sample + " / "}
                              {p.category[lang]}
                            </small>
                          </Link>
                        </SwiperSlide>
                      ))}
                  </Swiper>
                </section>
                <section className="wash" id="services">
                  <small>02 / {t("Services", "சேவைகள்")}</small>
                  <h2>{t("Engineering services", "பொறியியல் சேவைகள்")}</h2>
                  <p>
                    {t(
                      "With " +
                        c.experience +
                        "+ years in civil engineering, our engineer takes a building from site measurements and AutoCAD floor plans through construction and finishing. Room layouts, material choices and on-site work are reviewed together so the finished spaces fit your daily routine.",
                      "கட்டிடப் பொறியியலில் " +
                        c.experience +
                        " ஆண்டுகளுக்கும் மேலான அனுபவத்துடன், எங்கள் பொறியாளர் நில அளவீடு, AutoCAD வரைபடம், கட்டுமானம் முதல் இறுதிக்கட்டப் பணிகள் வரை கவனிக்கிறார். உங்கள் அன்றாடத் தேவைகளுக்கு ஏற்ப அறை அமைப்பும் பொருட்களும் தேர்வு செய்யப்படுகின்றன.",
                    )}
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 reveal">
                    {(c.services as string[][]).map((s, i) => {
                      const Icon = [
                        Layers,
                        BedDouble,
                        CalendarDays,
                        Ruler,
                        House,
                        Building2,
                        DraftingCompass,
                        HardHat,
                        Hammer,
                        Calculator,
                      ][i % 6];
                      return (
                        <motion.article
                          key={i}
                          whileHover={reduced ? {} : { y: -5, rotateX: 3 }}
                        >
                          <Icon />
                          {s[lang]}
                        </motion.article>
                      );
                    })}
                  </div>
                  <div className="remote-plan reveal">
                    <div>
                      <small>{t("Remote service", "இணையவழி சேவை")}</small>
                      <h3>{c.onlinePlanning[lang]}</h3>
                      <p>
                        {t(
                          "Outside our construction area? Request architectural drawings or a 2D floor plan without booking construction. Start online from wherever you live.",
                          "எங்கள் கட்டுமானச் சேவைப் பகுதிக்கு வெளியே வசிக்கிறீர்களா? கட்டுமானப் பணியை ஒப்படைக்காமலேயே கட்டிட வரைபடம் அல்லது 2D தள வரைபடம் பெற இணையவழியில் விசாரிக்கலாம்.",
                        )}
                      </p>
                      <Link
                        className="pill"
                        to="/contact/planning"
                        viewTransition={!reduced}
                      >
                        {t("Enquire about plans", "வரைபடம் பற்றி விசாரிக்க")}
                        <ArrowUpRight />
                      </Link>
                    </div>
                    <Stage index={2} />
                  </div>
                </section>
                <section id="process">
                  <small>03 / {t("Typical process", "பொதுவான நடைமுறை")}</small>
                  <h2>{t("From plan to keys", "திட்டம் முதல் ஒப்படைப்பு வரை")}</h2>
                  <div className="grid md:grid-cols-2 gap-10">
                    <div>
                      {steps.map((s, i) => (
                        <button
                          key={i}
                          className="row"
                          aria-pressed={step === i}
                          onClick={() => changeStage(i)}
                        >
                          {num(i + 1)}　{s[lang]}
                          <ArrowUpRight />
                        </button>
                      ))}
                    </div>
                    <article
                      className="stage-panel"
                      tabIndex={0}
                      aria-label={t("Construction stages", "கட்டுமானப் படிகள்")}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                          e.preventDefault();
                          changeStage(step + (e.key === "ArrowRight" ? 1 : -1));
                        }
                      }}
                      onTouchStart={(e) => {
                        origin.current = [
                          e.touches[0].clientX,
                          e.touches[0].clientY,
                        ];
                      }}
                      onTouchEnd={(e) => {
                        const finger = e.changedTouches[0];
                        const dx = origin.current[0] - finger.clientX;
                        if (
                          Math.abs(dx) >
                          Math.max(
                            48,
                            Math.abs(origin.current[1] - finger.clientY) * 1.6,
                          )
                        )
                          changeStage(step + Math.sign(dx));
                      }}
                    >
                      <div className="stage-tools">
                        <button
                          className="round"
                          aria-label={t("Previous stage", "முந்தைய படி")}
                          onClick={() => changeStage(step - 1)}
                        >
                          <ArrowLeft />
                        </button>
                        <small>
                          {num(step + 1)} / {num(steps.length)}
                        </small>
                        <span>
                          <i
                            style={{
                              transform:
                                "scaleX(" + (step + 1) / steps.length + ")",
                            }}
                          />
                        </span>
                        <button
                          className="round"
                          aria-label={t("Next stage", "அடுத்த படி")}
                          onClick={() => changeStage(step + 1)}
                        >
                          <ArrowRight />
                        </button>
                      </div>
                      <div aria-live="polite">
                        <div key={step}>
                          <Stage index={step} />
                          <div>
                            <h3>{steps[step][lang]}</h3>
                            {steps[step][lang + 2]}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </section>
                <section id="about" className="wash">
                  <svg
                    className="elevation"
                    aria-hidden="true"
                    viewBox="0 0 680 150"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="1"
                  >
                    {[
                      "M4 136H676M82 144V68H590V144M57 68H622M66 74H614",
                      "M183 68V16H524V68M162 16H550M174 10H539V16M348 16V68M435 16V68",
                      "M104 136V86H229V136M120 86V136M166 86V136M209 86V136M273 136V80H334V136M365 136V87H561V136M414 87V136M463 87V136M512 87V136",
                      "M204 68V29H321V68M244 29V68M281 29V68M364 68V29H505V68M463 29V68M347 48H524M347 53H524",
                      "M43 140V48M38 68H48M38 136H48M636 140V8M631 136H641M631 16H641M570 136V104L600 84L630 104V136M22 145H655",
                    ].map((d) => (
                      <path key={d} d={d} pathLength="1" />
                    ))}
                  </svg>
                  <small>04 / {t("About", "அறிமுகம்")}</small>
                  <h2>
                    {c.name ||
                      t("Independent civil engineer", "சுயாதீன கட்டிடப் பொறியாளர்")}
                  </h2>
                  {c.photo && <img width="320" src={c.photo} alt={c.name} />}
                  {[
                    c.qualifications,
                    c.background,
                    c.expertise,
                    c.philosophy,
                  ].map((v) => v && <p key={v}>{v}</p>)}
                  {c.experience > 0 && (
                    <h3 style={{ display: "block" }}>
                      <span className="counter">{c.experience}</span>+{" "}
                      {t("years of experience", "ஆண்டுகள் அனுபவம்")}
                    </h3>
                  )}
                  <p>
                    {t(
                      "At MSV Construction, you work directly with an independent engineer. He turns your ideas into an AutoCAD plan, checks how light and air move through the rooms, and follows the work on site from the first foundation to the final handover.",
                      "MSV Construction நிறுவனத்தில் நீங்கள் பொறியாளருடன் நேரடியாகப் பணியாற்றலாம். உங்கள் எண்ணங்களை AutoCAD வரைபடமாக மாற்றி, அறைகளில் வெளிச்சமும் காற்றோட்டமும் கிடைப்பதை ஆராய்ந்து, அடித்தளம் முதல் ஒப்படைப்பு வரை பணிகளை மேற்பார்வையிடுகிறார்.",
                    )}
                  </p>
                  <div className="agreement reveal">
                    <small>{t("Project agreement", "கட்டுமான ஒப்பந்தம்")}</small>
                    <h3>
                      {t(
                        "A clear plan for on-time handover",
                        "குறித்த நேரத்தில் ஒப்படைக்கத் தெளிவான திட்டம்",
                      )}
                    </h3>
                    <p>
                      {t(
                        "With " +
                          c.experience +
                          "+ years of experience, our engineer works with you to set a realistic handover date. Our goal is to finish on time and flag anything that could affect your move-in plans early.",
                        "கட்டுமானத் துறையில் " +
                          c.experience +
                          " ஆண்டுகளுக்கும் மேலான அனுபவமுள்ள எங்கள் பொறியாளர் உங்களுடன் கலந்தாலோசித்து ஒப்படைப்பு தேதியைத் திட்டமிடுகிறார். குறித்த நேரத்தில் பணிகளை முடிப்பதும், குடியேறும் தேதியைப் பாதிக்கக்கூடிய சிக்கல்களை முன்கூட்டியே தெரிவிப்பதும் எங்கள் நோக்கம்.",
                      )}
                    </p>
                    <ol>
                      {[
                        [
                          t("Before work begins", "பணி தொடங்கும் முன்"),
                          t(
                            "Agree on the drawings, materials, costs and payment stages in writing.",
                            "வரைபடங்கள், பொருட்கள், செலவு மற்றும் தவணைகளை எழுத்துப்பூர்வமாக உறுதி செய்யுங்கள்.",
                          ),
                        ],
                        [
                          t("During construction", "கட்டுமானத்தின்போது"),
                          t(
                            "Set dates for the foundation, structure and finishes. Review any change to cost or timing before approving extra work.",
                            "அடித்தளம், கட்டமைப்பு, இறுதிப் பணிகளுக்குத் தேதிகளை நிர்ணயிக்கவும். கூடுதல் பணிக்கு ஒப்புதல் அளிக்கும் முன் செலவு மற்றும் கால மாற்றங்களைப் பரிசீலிக்கவும்.",
                          ),
                        ],
                        [
                          t("Before handover", "ஒப்படைக்கும் முன்"),
                          t(
                            "Walk through the building together, list any remaining work and agree when it will be finished.",
                            "கட்டிடத்தை ஒன்றாகப் பார்வையிட்டு மீதமுள்ள பணிகளைப் பட்டியலிட்டு அவற்றை முடிக்கும் தேதியை உறுதி செய்யுங்கள்.",
                          ),
                        ],
                      ].map(([title, body], i) => (
                        <li key={title}>
                          <small>{num(i + 1)}</small>
                          <strong>{title}</strong>
                          {body}
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              </>
            ) : project ? (
              <>
                {project.animation && (
                  <Construction
                    key={project.slug}
                    directory={project.animation}
                    name={project.name}
                    fallback={project.images[0]}
                    lang={lang}
                    reduced={reduced}
                    jump={(y) => {
                      if (smooth.current)
                        smooth.current.scrollTo(y, {
                          immediate: true,
                          force: true,
                        });
                      else window.scrollTo(0, y);
                    }}
                    chat={wa(
                      t(
                        "Hello, I would like to discuss a similar building.",
                        "வணக்கம், இதேபோன்ற கட்டிடம் குறித்து பேச விரும்புகிறேன்.",
                      ) +
                        " " +
                        project.name +
                        " " +
                        location.origin +
                        pathname,
                    )}
                  />
                )}
                <section className="detail">
                  <Link to="/#projects">
                    <ArrowLeft />
                    {t("Projects", "திட்டங்கள்")}
                  </Link>
                  <h2>{project.name}</h2>
                  {project.exterior && (
                    <div className="study" key={project.slug}>
                      <button
                        onClick={() => {
                          Z(0);
                          dialog.current?.showModal();
                        }}
                      >
                        <img
                          src={
                            project.animation
                              ? project.animation + "/completed.jpeg"
                              : project.images[0]
                          }
                          alt={project.name}
                          onError={(e) => {
                            e.currentTarget.src = project.images[0];
                          }}
                        />
                        <Maximize2 />
                      </button>
                      <div>
                        <small>
                          {t("Exterior details", "வெளிப்புற விவரங்கள்")}
                        </small>
                        <dl>
                          {project.exterior.map((pair, i) => (
                            <div key={i}>
                              <dt>
                                {
                                  [
                                    t("Façade", "முகப்பு"),
                                    t("Colour palette", "வண்ணங்கள்"),
                                    t("Street level", "தெருவிலிருந்து தோற்றம்"),
                                  ][i]
                                }
                              </dt>
                              <dd>{pair[lang]}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  )}
                  {project.example && !project.bhk && !project.floors && (
                    <div className="spec">
                      <small>
                        {t(
                          "Sample details · awaiting confirmation",
                          "மாதிரி விவரங்கள் · இன்னும் உறுதி செய்யப்படவில்லை",
                        )}
                      </small>
                      <strong className="facts">
                        <Layers aria-hidden />
                        {project.example.floors} {t("floors", "தளங்கள்")}
                        <BedDouble aria-hidden />
                        {project.example.bhk} BHK
                      </strong>
                    </div>
                  )}
                  <small>
                    {project.sample && sample + " / "}
                    {project.category[lang]}
                  </small>
                  <p>
                    {[
                      project.location,
                      project.completionYear ?? project.year,
                      project.buildingType,
                      project.bhk,
                      project.plotArea &&
                        t("Plot ", "நிலம் ") + project.plotArea,
                      project.builtUpArea &&
                        t("Built-up ", "கட்டிடம் ") + project.builtUpArea,
                      project.liftAvailable == null
                        ? null
                        : project.liftAvailable
                          ? t("Lift", "மின்தூக்கி")
                          : t("No lift", "மின்தூக்கி இல்லை"),
                      project.plot,
                      project.area,
                      project.floors && project.floors + t(" floors", " தளங்கள்"),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p>{project.story?.[lang] || project.description}</p>
                  {project.specifications?.map(
                    ({ label, value }) =>
                      value?.[lang] && (
                        <div className="facts" key={label[0]}>
                          <Ruler />
                          {label[lang]} · {value[lang]}
                        </div>
                      ),
                  )}

                  <div className="flex gap-3 flex-wrap">
                    <Link
                      className="pill"
                      to={"/contact?project=" + project.slug}
                    >
                      {t(
                        "Enquire about this project",
                        "இந்தத் திட்டம் பற்றி விசாரிக்க",
                      )}
                      <ArrowUpRight />
                    </Link>
                    <button
                      className="pill glass"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(location.href);
                          H(true);
                        } catch {
                          prompt("URL", location.href);
                        }
                      }}
                    >
                      <Share2 />
                      {shared ? t("Copied", "நகலெடுத்தது") : t("Share", "பகிர்")}
                    </button>
                  </div>
                  <details
                    className="journey"
                    open={!!project.milestones?.length}
                  >
                    <summary>
                      <CalendarDays />
                      {project.milestones?.length
                        ? t("Project timeline", "திட்டக் காலவரிசை")
                        : t(
                            "Planning a similar building? Explore the typical stages",
                            "இதேபோன்ற கட்டிடம் கட்ட வேண்டுமா? பொதுவான கட்டங்களைப் பாருங்கள்",
                          )}
                    </summary>
                    <ol>
                      {project.milestones?.length
                        ? project.milestones.map((m) => (
                            <li key={m.date + m.title[0]}>
                              <small>{m.date}</small>
                              {m.title[lang]}
                            </li>
                          ))
                        : steps.map((stage, i) => (
                            <li key={i}>
                              <small>{num(i + 1)}</small>
                              <b>{stage[lang]}</b>
                              <div>{stage[lang + 2]}</div>
                            </li>
                          ))}
                    </ol>
                  </details>
                  {projects.length > 1 && (
                    <div className="switcher">
                      {[-1, 1].map((dir) => {
                        const other =
                          projects[
                            (projects.indexOf(project) +
                              dir +
                              projects.length) %
                              projects.length
                          ];
                        return (
                          <Link
                            key={dir}
                            viewTransition={!reduced}
                            onClick={() =>
                              (root.dataset.direction =
                                dir > 0 ? "next" : "previous")
                            }
                            to={"/projects/" + other.slug}
                          >
                            {dir < 0 && <ArrowLeft />}
                            <img
                              loading="lazy"
                              src={other.small || other.images[0]}
                              alt=""
                            />
                            <span>
                              <small>
                                {dir < 0
                                  ? t("Previous", "முந்தையது")
                                  : t("Next", "அடுத்தது")}
                              </small>
                              {other.name}
                            </span>
                            {dir > 0 && <ArrowRight />}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </section>
              </>
            ) : (
              <section className="detail">
                <h2>404</h2>
                <Link to="/">← {c.brand}</Link>
              </section>
            )}
            {((project && (!project.exterior || project.images.length > 1)) ||
              pathname === "/") && (
              <section id="gallery">
                <h2>{t("Photo gallery", "புகைப்படங்கள்")}</h2>
                {gallery.map((p) => (
                  <div key={p.slug}>
                    <h3>
                      {p.name} {p.sample && " / " + sample}
                      {!project && p.animation && (
                        <Link
                          viewTransition={!reduced}
                          to={"/projects/" + p.slug}
                        >
                          {t("View construction", "கட்டுமானம் பார்க்க")}
                          <ArrowUpRight />
                        </Link>
                      )}
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {photos.map(
                        ({ src, p: item }, i) =>
                          item === p && (
                            <button
                              key={i}
                              onClick={() => {
                                Z(i);
                                dialog.current?.showModal();
                              }}
                            >
                              <figure
                                style={{
                                  viewTransitionName:
                                    project && src === p.images[0]
                                      ? p.slug
                                      : undefined,
                                }}
                              >
                                {" "}
                                <img
                                  loading="lazy"
                                  srcSet={responsive(p, src)}
                                  sizes="(max-width:800px) 95vw, 45vw"
                                  src={src}
                                  alt={p.name + " " + (i + 1)}
                                />
                                <Maximize2 />
                              </figure>
                            </button>
                          ),
                      )}
                    </div>
                  </div>
                ))}
              </section>
            )}
            <dialog
              aria-label={t("Project photographs", "கட்டிடப் படங்கள்")}
              ref={dialog}
              data-lenis-prevent
              onClose={() => Z(-1)}
            >
              <button
                aria-label="Close"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
              {zoom >= 0 && (
                <Swiper
                  speed={reduced ? 0 : 500}
                  modules={[Keyboard, Navigation, Zoom]}
                  keyboard
                  navigation
                  zoom
                  initialSlide={zoom}
                >
                  {photos.map(({ src, p }, i) => (
                    <SwiperSlide key={i}>
                      <div className="swiper-zoom-container">
                        <img src={src} alt={p.name} />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </dialog>
          </>
        )}
        {isContact && (
          <section id="contact" className="wash">
            {planning ? (
              <>
                <Link to="/#services">
                  <ArrowLeft />
                  {t("Services", "சேவைகள்")}
                </Link>
                <h2>{c.onlinePlanning[lang]}</h2>
                <div className="plan-copy">
                  <div>
                    <p>
                      {t(
                        "You can start from anywhere, even outside our construction area. No in-person visit is needed for an initial enquiry. Discuss pricing, delivery time, drawing formats and revisions directly with the engineer.",
                        "எங்கள் கட்டுமானச் சேவைப் பகுதிக்கு வெளியிருந்தும் விசாரிக்கலாம். முதல் ஆலோசனைக்கு நேரில் வர வேண்டியதில்லை. கட்டணம், வழங்கும் காலம், வரைபடக் கோப்பு வடிவங்கள் மற்றும் திருத்தங்கள் குறித்து பொறியாளருடன் நேரடியாகப் பேசலாம்.",
                      )}
                    </p>
                    <p>
                      {t(
                        "After opening WhatsApp, attach any sketches or documents you already have.",
                        "WhatsApp திறந்ததும் உங்களிடம் உள்ள வரைபடங்கள் அல்லது ஆவணங்களை இணைக்கலாம்.",
                      )}
                    </p>
                  </div>
                  <aside>
                    <DraftingCompass />
                    <h3>{t("Before you build", "கட்டுமானத்திற்கு முன்")}</h3>
                    {t(
                      "A concept plan helps you explore room layouts. Do not use it to build. Construction-ready drawings require site-specific verification and all applicable approvals.",
                      "முதற்கட்ட வரைபடம் அறைகளின் அமைப்பைத் தேர்வு செய்ய உதவும். அதை வைத்து கட்டுமானத்தைத் தொடங்க வேண்டாம். கட்டுமான வரைபடங்களுக்கு அந்த இடத்திற்கான சரிபார்ப்பும் தேவையான அனுமதிகளும் அவசியம்.",
                    )}
                  </aside>
                </div>
                <h3>
                  {t("WhatsApp planning enquiry", "WhatsApp வரைபட விசாரணை")}
                </h3>
                <p>
                  {t(
                    "Only your name and project location are required. Leave other fields blank if unsure. Include units such as ft or m with dimensions.",
                    "பெயரும் கட்டுமான இடமும் மட்டும் அவசியம். தெரியாத விவரங்களை நிரப்ப வேண்டாம். அளவுகளை அடி அல்லது மீட்டரில் குறிப்பிடவும்.",
                  )}
                </p>
              </>
            ) : (
              <>
                {selected && (
                  <Link to={"/projects/" + selected.slug}>
                    <ArrowLeft />
                    {selected.name}
                  </Link>
                )}
                <h2>{t("Discuss your project", "உங்கள் திட்டம் பற்றி பேசலாம்")}</h2>
                <p>
                  {t(
                    "Personal consultations are available by prior arrangement. Contact our engineer to discuss your requirements and arrange a meeting. Tamil is preferred.",
                    "அழைக்கவும் அல்லது WhatsApp மூலம் தொடர்பு கொள்ளவும். தொலைபேசியில் பேசிய பிறகே நேரில் சந்திக்க நேரம் ஏற்பாடு செய்யப்படும்.",
                  )}
                </p>
                <div className="channels flex gap-6 flex-wrap">
                  {contact}
                  {c.phone && <span>{c.phone}</span>}
                </div>
                <p>
                  {t(
                    "Prepare a WhatsApp message",
                    "WhatsApp செய்திக்கான விருப்ப விவரங்கள்",
                  )}
                </p>
                <Link className="planning-link" to="/contact/planning">
                  {c.onlinePlanning[lang]}
                  <ArrowUpRight />
                </Link>
              </>
            )}
            <React.Suspense fallback={null}>
              <Enquiry planning={planning} t={t} inquiry={inquiry} wa={wa} />
            </React.Suspense>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({
                  top: 0,
                  behavior: reduced ? "instant" : "smooth",
                });
              }}
            >
              <ArrowUp />
              {t("Back to top", "மேலே செல்ல")}
            </a>
          </section>
        )}{" "}
      </main>
      {isContact && !planning && <footer>{contact}</footer>}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <RouterProvider
    router={createBrowserRouter([{ path: "*", element: <App /> }])}
  />,
);
