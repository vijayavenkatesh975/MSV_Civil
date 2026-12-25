import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Actions, specs, title, useSaved, type Item } from "./portfolio";

type ProjectItem = Item & {
  smallHeight?: number;
  height?: number;
};

export default function ProjectsCarousel({
  items,
  filter,
  lang,
  reduced,
  saved,
}: {
  items: ProjectItem[];
  filter: string;
  lang: number;
  reduced: boolean;
  saved: ReturnType<typeof useSaved>;
}) {
  useEffect(() => {
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      ScrollTrigger.refresh();
    });
  }, [filter, items.length]);

  return (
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
      {items.map((p) => (
        <SwiperSlide key={p.slug}>
          <Link viewTransition={!reduced} to={"/projects/" + p.slug}>
            <figure style={{ viewTransitionName: p.slug }}>
              <img
                loading="lazy"
                fetchPriority="low"
                width={640}
                height={p.smallHeight || p.height || 640}
                sizes="(max-width:800px) 95vw, 40vw"
                src={p.small || p.images[0]}
                alt={title(p, lang)}
              />
            </figure>
            <h3>
              {title(p, lang)}
              <ArrowUpRight />
            </h3>
          </Link>
          <div className="card-spec">{specs(p, lang)}</div>
          <Actions p={p} l={lang} saved={saved} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
