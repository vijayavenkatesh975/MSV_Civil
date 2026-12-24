// Paths use a normalized 300 by 300 image plane. They are illustration masks, not dimensions.
type Drawing = Record<
  "outline" | "ground" | "posts" | "slabs" | "openings" | "roof" | "finish",
  string
>;
export function renderer(
  canvas: HTMLCanvasElement,
  photo: HTMLImageElement,
  data: Drawing,
  layer?: (n: number) => HTMLImageElement | undefined,
) {
  const scale = Math.min(
    1,
    (innerWidth < 760 ? 620 : 960) /
      Math.max(photo.naturalWidth, photo.naturalHeight),
  );
  const w = (canvas.width = Math.round(photo.naturalWidth * scale)),
    h = (canvas.height = Math.round(photo.naturalHeight * scale));
  const ctx = canvas.getContext("2d")!;
  const paths = Object.fromEntries(
    Object.entries(data).map(([k, d]) => [k, new Path2D(d)]),
  );
  const { outline, ground, posts, slabs, openings, roof, finish } = paths;
  const cache = new Map<number, HTMLCanvasElement>();
  function frame(n: number) {
    const prepared = layer?.(n);
    if (prepared) return prepared;
    const cached = cache.get(n);
    if (cached) return cached;
    const buffer = document.createElement("canvas");
    buffer.width = w;
    buffer.height = h;
    const c = buffer.getContext("2d")!;
    c.scale(w / 300, h / 300);
    function line(path: Path2D, width: number, color: string) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(path);
    }
    function paint(path: Path2D, color: string) {
      c.fillStyle = color;
      c.fill(path);
    }
    function image(mask?: Path2D, plain = false) {
      c.save();
      if (mask) c.clip(mask);
      if (!plain) c.filter = "grayscale(1) contrast(.78)";
      c.drawImage(photo, 0, 0, 300, 300);
      c.restore();
    }
    if (n === 11) image(undefined, true);
    else {
      // Restrict masonry to the traced external envelope.
      c.save();
      c.clip(outline);
      if (n >= 3) line(posts, 5, "#a1afbd");
      if (n >= 4) line(slabs, 5, "#c6ced7");
      if (n >= 5) {
        const brick = c.createLinearGradient(0, 0, 280, 90);
        brick.addColorStop(0, "#643f38");
        brick.addColorStop(0.42, "#b36c4a");
        brick.addColorStop(1, "#8a4935");
        c.fillStyle = brick;
        c.fill(outline);
        c.beginPath();
        for (let y = 0; y < 300; y += 4) {
          c.moveTo(0, y);
          c.lineTo(300, y);
          for (let x = y % 8 ? 5 : 0; x < 300; x += 10) {
            c.moveTo(x, y);
            c.lineTo(x, y + 4);
          }
        }
        c.strokeStyle = "#e4b89a";
        c.lineWidth = 0.38;
        c.stroke();
        line(slabs, 3, "#c6b5a6");
        paint(openings, "#15202c");
        if (n >= 6) image(openings);
        if (n >= 8) image(outline);
        if (n >= 9) image(outline, true);
        if (n < 7) {
          c.save();
          c.globalCompositeOperation = "destination-out";
          paint(roof, "black");
          c.restore();
        }
        if (n < 10) paint(finish, "#202936");
      }
      c.restore();
      if (n >= 7) image(roof, n >= 9);
      if (n >= 10) image(finish, true);
      if (n === 0) line(ground, 0.5, "#758aa5");
      if (n > 0 && n < 8) {
        line(ground, n === 1 ? 4 : 7, "#485970");
        c.save();
        c.translate(0, n === 1 ? -2 : -5);
        line(ground, n === 1 ? 1 : 5, "#a7bacd");
        c.restore();
        line(ground, 0.6, "#fff");
      }
      if (n >= 4 && n < 8) line(outline, 0.65, "#d7e6fa");
      if (n === 1) {
        c.save();
        c.translate(0, -6);
        line(ground, 1, "#8098b3");
        c.restore();
      }
    }
    cache.set(n, buffer);
    return buffer;
  }
  return (progress: number) => {
    const pos = progress * 11,
      from = Math.min(10, Math.floor(pos)),
      f = pos - from;
    for (const key of cache.keys())
      if (key < from - 1 || key > from + 2) cache.delete(key);
    const prev = frame(from),
      next = frame(from + 1);
    const reveal = from < 2 ? f * 0.24 : f;
    // Overlap adjacent states along a soft rising edge. Reverse uses the same frames.
    const edge = Math.round(h * (1 - reveal)),
      feather = Math.min(18, edge, h - edge);
    ctx.clearRect(0, 0, w, h);
    if (edge > 0) ctx.drawImage(prev, 0, 0, w, edge, 0, 0, w, edge);
    if (edge < h)
      ctx.drawImage(next, 0, edge, w, h - edge, 0, edge, w, h - edge);
    if (feather > 0) {
      for (let i = -feather; i < feather; i += 2) {
        ctx.globalAlpha = 0.5 * (1 - Math.abs(i) / feather);
        ctx.drawImage(
          i < 0 ? next : prev,
          0,
          edge + i,
          w,
          2,
          0,
          edge + i,
          w,
          2,
        );
      }
      ctx.globalAlpha = 1;
    }
  };
}
