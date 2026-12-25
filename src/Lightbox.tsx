import { Swiper, SwiperSlide } from "swiper/react";
import { Zoom, Keyboard, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/zoom";
import "swiper/css/navigation";
import { title, type Item } from "./portfolio";

export default function Lightbox({
  photos,
  zoom,
  lang,
  reduced,
}: {
  photos: { src: string; p: Item; i: number }[];
  zoom: number;
  lang: number;
  reduced: boolean;
}) {
  return (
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
            <img src={src} alt={title(p, lang)} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
