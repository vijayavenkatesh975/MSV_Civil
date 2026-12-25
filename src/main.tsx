import {
  Actions,
  Selector,
  useSaved,
  title,
  specs,
  projectFeatures,
  summary,
  share,
  enabled,
  modes,
} from "./portfolio";

const Extras = React.lazy(() => import("./Extras"));
import Construction from "./Construction";
const ProjectsCarousel = React.lazy(() => import("./ProjectsCarousel"));
const Lightbox = React.lazy(() => import("./Lightbox"));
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
  Car,
  ArrowUpDown,
  TrendingUp,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "lenis/dist/lenis.css";
import "./style.css";
import "./motion.css";
import "./extras.css";
import c from "./company.json";
import data from "./projects.json";

let CachedLightbox: React.ComponentType<{
  photos: { src: string; p: Entry; i: number }[];
  zoom: number;
  lang: number;
  reduced: boolean;
}> | null = null;
const preloadLightbox = () =>
  import("./Lightbox").then((m) => {
    CachedLightbox = m.default;
    return m.default;
  });

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
type Entry = (typeof data)[number] & {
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

  plotArea?: string;
  builtUpArea?: string;

  slug?: string;
  name?: string;
  category?: string[];
  sample?: boolean;

  year?: number;
  plot?: string;
  area?: string;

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
  const smooth = useRef<{ scrollTo: (y: number, opts?: Record<string, unknown>) => void; destroy: () => void } | null>(null);
  const saved = useSaved();
  const req = Number(new URLSearchParams(search).get("service"));
  const mode = planning ? 1 : req !== 1 && enabled[req] ? req : 0;
  const extra = ["/tools", "/contact-card", "/shortlist", "/faq"].includes(
    pathname,
  );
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
  const nav = ["Home", "Projects", "Services", "About", "Contact", "Tools"];
  const link = (id: string) =>
    id === "Tools"
      ? "/tools"
      : id === "Contact"
        ? "/contact"
        : "/#" + id.toLowerCase();
  const wa = (message: string) =>
    "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(message);
  const inquiry =
    mode === 4
      ? t(
          "Hello Srinivasan Sir, please call me back when available to discuss my project with MSV Construction. (Callback request)",
          "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction திட்டம் குறித்து பேச வாய்ப்பு இருக்கும்போது என்னை அழைக்கவும். (அழைப்புக் கோரிக்கை)",
        )
      : mode > 1
        ? modes[mode][lang]
        : planning
          ? t(
              "Hello Srinivasan Sir, I would like to enquire about online floor planning and architectural drawings through MSV Construction.",
              "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction மூலம் இணையவழி தள வரைபடம் மற்றும் கட்டிட வடிவமைப்பு குறித்து விசாரிக்க விரும்புகிறேன்.",
            )
          : t(
              "Hello Srinivasan Sir, I would like to enquire about building construction through MSV Construction.",
              "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction மூலம் கட்டிட கட்டுமானம் குறித்து விசாரிக்க விரும்புகிறேன்.",
            ) +
            (selected
              ? "\n" +
                t(
                  "Reference Project",
                  "மாதிரித் திட்டம்",
                ) +
                " – " +
                summary(selected, lang)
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
      (extra
        ? pathname.slice(1)
        : planning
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
    const reveal = new IntersectionObserver((entries) => {
      for (const { target: node, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(node);
        node.animate(
          [
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 650, easing: "ease-out" },
        );
      }
    });
    document
      .querySelectorAll("section figure,section h2,.reveal")
      .forEach((node) => reveal.observe(node));

    let aborted = false;
    let cleanup: (() => void) | undefined;
    Promise.all([
      import("lenis"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([lenisMod, gsapMod, stMod]) => {
      if (aborted) return;
      const Lenis = lenisMod.default;
      const gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ anchors: true });
      smooth.current = lenis as unknown as typeof smooth.current;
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
      ScrollTrigger.refresh();
      cleanup = () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        smooth.current = null;
      };
    });
    return () => {
      aborted = true;
      reveal.disconnect();
      cleanup?.();
    };
  }, [key]);
  useEffect(() => {
    void preloadLightbox();
  }, []);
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
      if (native) {
        scroll();
        return;
      }
      limit = Math.max(1, root.scrollHeight - innerHeight);
      scroll();
    }
    measure();
    window.addEventListener("scroll", scroll, { passive: true });
    let observer: ResizeObserver | undefined;
    if (!native) {
      observer = new ResizeObserver(measure);
      observer.observe(document.body);
    }
    return () => {
      observer?.disconnect();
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
                (pathname === "/tools" && n === "Tools") ||
                (pathname.startsWith("/projects/") && n === "Projects") ||
                (pathname === "/" && (hash || "#home") === link(n).slice(1))
                  ? "active"
                  : ""
              }
              to={link(n)}
              onClick={() => O(false)}
            >
              {lang
                ? [
                    "முகப்பு",
                    "திட்டங்கள்",
                    "சேவைகள்",
                    "அறிமுகம்",
                    "தொடர்பு",
                    "கருவிகள்",
                  ][i]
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
        {extra ? (
          <React.Suspense fallback={<section>MSV</section>}>
            <Extras path={pathname} l={lang} saved={saved} />
          </React.Suspense>
        ) : (
          !isContact && (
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
                      <picture>
                        <source
                          media="(max-width: 800px)"
                          srcSet={hero.small}
                        />
                        <img
                          key={hero.slug}
                          fetchPriority="high"
                          width={hero.width || 1254}
                          height={(hero as Entry & { height?: number }).height || 1254}
                          srcSet={responsive(hero, hero.images[0])}
                          sizes="(max-width:800px) 100vw, 46vw"
                          src={hero.images[0]}
                          alt={title(hero, lang)}
                        />
                      </picture>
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
                              width:
                                ((index + 1) * 100) / projects.length + "%",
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
                          <strong>{title(hero, lang).split(" · ")[0]}</strong>
                        </div>
                        <ArrowUpRight />
                      </Link>
                    </div>
                  </div>
                  <section className="start">
                    <small>MSV / {t("Start here", "தொடங்குங்கள்")}</small>
                    <h2>{t("What do you need?", "உங்களுக்கு என்ன தேவை?")}</h2>
                    <Selector l={lang} />
                    <div className="trust">
                      <div>
                        <strong>
                          {t(
                            "Plan directly with Srinivasan",
                            "பொறியாளர் ஸ்ரீனிவாசனுடன் நேரடியாகத் திட்டமிடுங்கள்",
                          )}
                        </strong>
                        <small className="engineer-badge">
                          {c.role?.[lang] || t("Civil Engineer | MSV Construction", "கட்டிடப் பொறியாளர் | MSV Construction")}
                        </small>
                      </div>
                      <p>
                        {t(
                          "Explore nine completed buildings, then discuss your site and layout directly with Srinivasan. Check local construction availability by location. Remote floor plans are available separately.",
                          "முடிக்கப்பட்ட ஒன்பது கட்டிடங்களைப் பார்த்து உங்கள் மனை மற்றும் அறை அமைப்பைப் பொறியாளர் ஸ்ரீனிவாசனுடன் நேரடியாகப் பேசுங்கள். உங்கள் பகுதியில் கட்டுமானச் சேவை உள்ளதா எனக் கேளுங்கள். இணையவழி வரைபடங்களைத் தனியாகப் பெறலாம்.",
                        )}
                      </p>
                      <Link to="/contact-card">
                        {t("Save contact", "தொடர்பைச் சேமிக்க")} ↗
                      </Link>
                    </div>
                  </section>
                  <section id="projects">
                    <small>01 / {t("Portfolio", "தொகுப்பு")}</small>
                    <h2>{t("Selected projects", "தேர்ந்த திட்டங்கள்")}</h2>
                    <div className="flex flex-wrap gap-2 mb-8 filters">
                      {[
                        t("All", "அனைத்தும்"),
                        t("Apartments", "அடுக்குமாடி"),
                        t("Duplex residences", "டூப்ளெக்ஸ்"),
                        t("Bungalows", "பங்களாக்கள்"),
                        "2 BHK",
                        "3 BHK",
                      ].map((label, i) => (
                        <button
                          key={i}
                          className={"pill " + (+filter === i ? "" : "glass")}
                          aria-pressed={+filter === i}
                          onClick={() => F(String(i))}
                        >
                          {label}
                        </button>
                      ))}
                      <Link to="/shortlist">
                        {t("Shortlist", "விருப்பப் பட்டியல்")} ({saved.ids.length})
                      </Link>
                    </div>
                    <React.Suspense
                      fallback={
                        <div className="grid md:grid-cols-3 gap-6">
                          {projects.slice(0, 3).map((p) => (
                            <div key={p.slug}>
                              <figure>
                                <img
                                  loading="lazy"
                                  width={640}
                                  height={
                                    (p as Entry & { smallHeight?: number })
                                      .smallHeight || 640
                                  }
                                  src={p.small || p.images[0]}
                                  alt={title(p, lang)}
                                />
                              </figure>
                            </div>
                          ))}
                        </div>
                      }
                    >
                      <ProjectsCarousel
                        items={projects.filter(
                          (p) =>
                            [
                              true,
                              p.buildingType === "Residential apartments",
                              p.duplex,
                              p.buildingType === "Duplex bungalow",
                              p.bhk === 2,
                              p.bhk === 3,
                            ][+filter],
                        )}
                        filter={filter}
                        lang={lang}
                        reduced={reduced}
                        saved={saved}
                      />
                    </React.Suspense>
                  </section>
                  <section className="wash" id="services">
                    <small>02 / {t("Services", "சேவைகள்")}</small>
                    <h2>{t("Engineering services", "பொறியியல் சேவைகள்")}</h2>
                    <p>
                      {t(
                        "Our engineer takes a building from site measurements and AutoCAD floor plans through construction and finishing. Room layouts, material choices and on-site work are reviewed together so the finished spaces fit your daily routine.",
                        "எங்கள் பொறியாளர் நில அளவீடு, AutoCAD வரைபடம், கட்டுமானம் முதல் இறுதிக்கட்டப் பணிகள் வரை கவனிக்கிறார். உங்கள் அன்றாடத் தேவைகளுக்கு ஏற்ப அறை அமைப்பும் பொருட்களும் தேர்வு செய்யப்படுகின்றன.",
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
                          <article key={i}>
                            <Icon />
                            {s[lang]}
                          </article>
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
                    <small>
                      03 / {t("Typical process", "பொதுவான நடைமுறை")}
                    </small>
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
                            changeStage(
                              step + (e.key === "ArrowRight" ? 1 : -1),
                            );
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
                              Math.abs(origin.current[1] - finger.clientY) *
                                1.6,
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
                        t(
                          "Independent civil engineer",
                          "சுயாதீன கட்டிடப் பொறியாளர்",
                        )}
                    </h2>
                    {c.name && (
                      <div className="engineer-role">
                        {c.role?.[lang] ||
                          t(
                            "Civil Engineer | MSV Construction",
                            "கட்டிடப் பொறியாளர் | MSV Construction",
                          )}
                      </div>
                    )}
                    {c.photo && <img width="320" src={c.photo} alt={c.name} />}
                    {[
                      c.qualifications,
                      c.background,
                      c.expertise,
                      c.philosophy,
                    ].map((v) => v && <p key={v}>{v}</p>)}
                    {Number(c.experience) > 0 && (
                      <h3 style={{ display: "block" }}>
                        <span className="counter">{c.experience}</span>+{" "}
                        {t("years of experience", "ஆண்டுகள் அனுபவம்")}
                      </h3>
                    )}
                    <p>
                      {t(
                        "At MSV Construction, you work directly with Civil Engineer Srinivasan. He turns your ideas into an AutoCAD plan, reviews natural light and ventilation across rooms, and oversees construction on site from foundation to final handover.",
                        "MSV Construction நிறுவனத்தில் நீங்கள் கட்டிடப் பொறியாளர் ஸ்ரீனிவாசனுடன் நேரடியாகப் பணியாற்றலாம். உங்கள் எண்ணங்களை AutoCAD வரைபடமாக மாற்றி, அறைகளில் வெளிச்சமும் காற்றோட்டமும் கிடைப்பதை ஆராய்ந்து, அடித்தளம் முதல் ஒப்படைப்பு வரை பணிகளை மேற்பார்வையிடுகிறார்.",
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
                          "Our engineer works with you to set a realistic handover date. Our goal is to finish on time and flag anything that could affect your move-in plans early.",
                          "எங்கள் பொறியாளர் உங்களுடன் கலந்தாலோசித்து ஒப்படைப்பு தேதியைத் திட்டமிடுகிறார். குறித்த நேரத்தில் பணிகளை முடிப்பதும், குடியேறும் தேதியைப் பாதிக்கக்கூடிய சிக்கல்களை முன்கூட்டியே தெரிவிப்பதும் எங்கள் நோக்கம்.",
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
                      name={title(project, lang)}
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
                          "Hello Srinivasan Sir, I would like to discuss a similar building through MSV Construction.",
                          "வணக்கம் ஸ்ரீனிவாசன் சார், MSV Construction மூலம் இதேபோன்ற கட்டிடம் குறித்து பேச விரும்புகிறேன்.",
                        ) +
                          "\n" +
                          summary(project, lang),
                      )}
                    />
                  )}
                  <section className="detail" id="project-details">
                    <Link to="/#projects">
                      <ArrowLeft />
                      {t("Projects", "திட்டங்கள்")}
                    </Link>
                    <h2>{title(project, lang)}</h2>
                    <div className="spec">
                      <small>
                        {t("Main Project Features", "முக்கிய திட்ட அம்சங்கள்")}
                      </small>
                      <div className="feature-grid">
                        {projectFeatures(project, lang).map((feat) => {
                          const IconMap: Record<string, React.ComponentType> = {
                            type: Building2,
                            bhk: BedDouble,
                            area: Ruler,
                            floors: Layers,
                            terrace: Sun,
                            parking: Car,
                            lift: ArrowUpDown,
                            duplex: House,
                            stairs: TrendingUp,
                          };
                          const Icon = IconMap[feat.id] || Ruler;
                          return (
                            <div className="feature-card" key={feat.id}>
                              <Icon />
                              <div>
                                <span>{feat.label}</span>
                                <strong>{feat.value}</strong>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    {project.exterior && (
                      <div className="study" key={project.slug}>
                        <button
                          onClick={() => {
                            Z(0);
                            dialog.current?.showModal();
                          }}
                        >
                          <img
                            width={project.width || 1254}
                            height={
                              (project as Entry & { height?: number }).height ||
                              1254
                            }
                            src={
                              project.animation
                                ? project.animation + "/completed.jpeg"
                                : project.images[0]
                            }
                            alt={title(project, lang)}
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
                      <a
                        className="pill glass"
                        href={wa(
                          t(
                            "Hello Srinivasan Sir, I would like to discuss a building similar to this completed project:",
                            "வணக்கம் ஸ்ரீனிவாசன் சார், இந்த முடிக்கப்பட்ட திட்டத்தைப் போன்ற கட்டிடம் குறித்துப் பேச விரும்புகிறேன்:",
                          ) +
                            "\n" +
                            summary(project, lang),
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        <MessageCircle />
                        {t("Enquire on WhatsApp", "WhatsApp இல் விசாரிக்க")}
                      </a>
                      <button
                        className="pill glass"
                        onClick={async () => {
                          H(
                            !!(await share(
                              title(project, lang),
                              location.href,
                            )),
                          );
                        }}
                      >
                        <Share2 />
                        {shared
                          ? t("Copied", "நகலெடுத்தது")
                          : t("Share", "பகிர்")}
                      </button>
                    </div>
                    <button
                      className="save-project"
                      aria-pressed={saved.ids.includes(project.slug)}
                      onClick={() => saved.toggle(project.slug)}
                    >
                      {saved.ids.includes(project.slug)
                        ? t("Remove from shortlist", "பட்டியலிலிருந்து நீக்க")
                        : t("Save to shortlist", "பட்டியலில் சேமிக்க")}
                    </button>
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
                                width={60}
                                height={68}
                                src={other.small || other.images[0]}
                                alt=""
                              />
                              <span>
                                <small>
                                  {dir < 0
                                    ? t("Previous", "முந்தையது")
                                    : t("Next", "அடுத்தது")}
                                </small>
                                {title(other, lang)}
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
                        {title(p, lang)} {p.sample && " / " + sample}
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
                                    fetchPriority="low"
                                    width={p.width || 1254}
                                    height={
                                      (p as Entry & { height?: number })
                                        .height || 1254
                                    }
                                    srcSet={responsive(p, src)}
                                    sizes="(max-width:800px) 95vw, 45vw"
                                    src={src}
                                    alt={title(p, lang) + " " + (i + 1)}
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
                {zoom >= 0 &&
                  (CachedLightbox ? (
                    <CachedLightbox
                      photos={photos}
                      zoom={zoom}
                      lang={lang}
                      reduced={reduced}
                    />
                  ) : (
                    <React.Suspense fallback={null}>
                      <Lightbox
                        photos={photos}
                        zoom={zoom}
                        lang={lang}
                        reduced={reduced}
                      />
                    </React.Suspense>
                  ))}
              </dialog>
            </>
          )
        )}
        {isContact && (
          <section id="contact" className="wash">
            <Selector l={lang} />
            {planning ? (
              <>
                <Link to="/#services">
                  <ArrowLeft />
                  {t("Services", "சேவைகள்")}
                </Link>
                <h2>{c.onlinePlanning[lang]}</h2>
                <p>
                  {t(
                    "Share measurements, requirements, sketches or photos on WhatsApp. Review them by phone or WhatsApp, then agree on the fee and timing. The engineer prepares and delivers the drawings digitally. Discuss changes directly.",
                    "அளவுகள், தேவைகள், படங்கள் அல்லது வரைபடங்களை WhatsApp மூலம் பகிருங்கள். தொலைபேசியில் அல்லது WhatsApp வழியாகப் பேசி கட்டணம் மற்றும் காலத்தை முடிவு செய்யுங்கள். பொறியாளர் வரைபடங்களைத் தயாரித்து மின்னணு முறையில் அனுப்புவார். மாற்றங்களை நேரடியாகப் பேசலாம்.",
                  )}
                </p>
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
                    {title(selected, lang)}
                  </Link>
                )}
                <h2>{t("Discuss your project", "உங்கள் திட்டம் பற்றி பேசலாம்")}</h2>
                {c.name && (
                  <div className="engineer-role">
                    <strong>{c.name}</strong> ·{" "}
                    {c.role?.[lang] ||
                      t(
                        "Civil Engineer | MSV Construction",
                        "கட்டிடப் பொறியாளர் | MSV Construction",
                      )}
                  </div>
                )}
                <p>
                  {t(
                    "Personal consultations with Srinivasan are available by prior arrangement. Contact our engineer to discuss your requirements and arrange a meeting. Tamil is preferred.",
                    "ஸ்ரீனிவாசனுடன் நேரடி ஆலோசனை முன்கூட்டியே அழைத்து நேரம் ஒதுக்கிய பின்னரே வழங்கப்படும். அழைக்கவும் அல்லது WhatsApp மூலம் தொடர்பு கொள்ளவும்.",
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
              <Enquiry
                key={mode + (selected?.slug || "")}
                mode={mode}
                planning={planning}
                t={t}
                lang={lang}
                selected={selected}
                inquiry={inquiry}
                wa={wa}
              />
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
      <div className="resources">
        {[
          ["/tools", "Planning tools", "கருவிகள்"],
          ["/shortlist", "Shortlist", "விருப்பங்கள்"],
          ["/faq", "FAQ", "கேள்விகள்"],
          ["/contact-card", "Visiting card", "தொடர்பு அட்டை"],
        ].map(([url, en, ta]) => (
          <Link key={url} to={url}>
            {t(en, ta)}
          </Link>
        ))}
        <a download href="/portfolio.pdf">
          {t("Portfolio PDF", "திட்டங்கள் PDF")} ↓
        </a>
      </div>
      <footer>
        {c.name && (
          <span className="footer-id">
            <strong>{c.name}</strong> ·{" "}
            {c.role?.[lang] ||
              t(
                "Civil Engineer | MSV Construction",
                "கட்டிடப் பொறியாளர் | MSV Construction",
              )}
          </span>
        )}
        {contact}
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <RouterProvider
    router={createBrowserRouter([{ path: "*", element: <App /> }])}
  />,
);
