// Paths use a normalized 300 by 300 image plane. They are illustration masks, not dimensions.
type Drawing = Record<
  "outline" | "ground" | "posts" | "slabs" | "openings" | "roof" | "finish",
  string
>;

type Point = { x: number; y: number };
type Segment = { x1: number; y1: number; x2: number; y2: number };

function parseGround(d: string): Point[] {
  const pts: Point[] = [];
  const tokens = d.match(/[MLHVZ]|-?\d+(?:\.\d+)?/gi) || [];
  let cmd = "M";
  let x = 0,
    y = 0;
  let i = 0;
  while (i < tokens.length) {
    const tok = tokens[i];
    if (/^[MLHVZ]$/i.test(tok)) {
      cmd = tok.toUpperCase();
      i++;
      continue;
    }
    if (cmd === "M" || cmd === "L") {
      x = parseFloat(tok);
      y = parseFloat(tokens[i + 1] ?? String(y));
      pts.push({ x, y });
      i += 2;
    } else if (cmd === "H") {
      x = parseFloat(tok);
      pts.push({ x, y });
      i += 1;
    } else if (cmd === "V") {
      y = parseFloat(tok);
      pts.push({ x, y });
      i += 1;
    } else {
      i += 1;
    }
  }
  return pts.length >= 2 ? pts : [{ x: 10, y: 272 }, { x: 290, y: 272 }];
}

function parsePosts(d: string): Segment[] {
  const segs: Segment[] = [];
  const parts = d.split("M").slice(1);
  for (const part of parts) {
    const nums = part.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
    if (nums.length >= 4) {
      const [x1, y1, x2, y2] = nums;
      const bot = y1 >= y2 ? { x: x1, y: y1 } : { x: x2, y: y2 };
      const top = y1 >= y2 ? { x: x2, y: y2 } : { x: x1, y: y1 };
      segs.push({ x1: bot.x, y1: bot.y, x2: top.x, y2: top.y });
    } else if (nums.length === 3 && /V/i.test(part)) {
      const [x1, y1, y2] = nums;
      segs.push({
        x1,
        y1: Math.max(y1, y2),
        x2: x1,
        y2: Math.min(y1, y2),
      });
    }
  }
  return segs;
}

export function renderer(
  canvas: HTMLCanvasElement,
  photo: HTMLImageElement,
  data: Drawing & { feature?: string },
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
  const { feature, ...geometry } = data;
  const paths = Object.fromEntries(
    Object.entries(geometry).map(([k, d]) => [k, new Path2D(d)]),
  );
  const { outline, ground, posts, slabs, openings, roof, finish } = paths;
  const groundPts = parseGround(data.ground);
  const postSegs = parsePosts(data.posts);
  const minX = Math.max(4, Math.min(...groundPts.map((p) => p.x)));
  const maxX = Math.min(296, Math.max(...groundPts.map((p) => p.x)));
  const avgY =
    groundPts.reduce((s, p) => s + p.y, 0) / Math.max(1, groundPts.length);
  const maxY = Math.min(288, Math.max(...groundPts.map((p) => p.y)));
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
      c.lineCap = "round";
      c.lineJoin = "round";
      c.stroke(path);
    }
    function paint(path: Path2D, color: string) {
      c.fillStyle = color;
      c.fill(path);
    }
    function image(mask?: Path2D, plain = false) {
      c.save();
      if (mask) c.clip(mask);
      if (!plain) c.filter = "grayscale(1) contrast(.84) brightness(1.02)";
      c.drawImage(photo, 0, 0, 300, 300);
      c.restore();
    }

    let seed = 7283 + Math.round(avgY);
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function grit(count: number, bounds?: [number, number, number, number]) {
      const [bx, by, bw, bh] = bounds || [0, 0, 300, 300];
      for (let i = 0; i < count; i++) {
        c.fillStyle = random() > 0.5 ? "#fff3" : "#0004";
        c.fillRect(
          bx + random() * bw,
          by + random() * bh,
          random() * 1.4,
          0.65,
        );
      }
    }

    // Build a diorama earth + plinth base directly aligned with the project's ground polyline.
    function buildBasePath(offsetY: number, depthBack: number) {
      const p = new Path2D();
      const first = groundPts[0];
      const last = groundPts[groundPts.length - 1];
      p.moveTo(first.x, Math.min(296, first.y + offsetY));
      for (let i = 1; i < groundPts.length; i++) {
        p.lineTo(groundPts[i].x, Math.min(296, groundPts[i].y + offsetY));
      }
      const backRightX = Math.min(maxX, last.x + 4);
      const backLeftX = Math.max(minX, first.x + 6);
      p.lineTo(backRightX, Math.max(40, last.y + offsetY - depthBack));
      for (let i = groundPts.length - 2; i >= 1; i--) {
        p.lineTo(
          groundPts[i].x + 10,
          Math.max(40, groundPts[i].y + offsetY - depthBack),
        );
      }
      p.lineTo(backLeftX, Math.max(40, first.y + offsetY - depthBack));
      p.closePath();
      return p;
    }

    function drawDioramaBase(stageNum: number) {
      const alpha = stageNum <= 13 ? 1 : stageNum === 14 ? 0.45 : 0.18;
      c.save();
      c.globalAlpha = alpha;
      const soilTop = buildBasePath(0, 38);
      c.shadowColor = "#0009";
      c.shadowBlur = 12;
      c.shadowOffsetY = 6;
      paint(soilTop, stageNum < 4 ? "#8d6847" : "#766656");
      c.shadowColor = "transparent";

      // Front cutaway earth thickness following the exact ground polyline.
      const thickness = 11;
      const frontWall = new Path2D();
      frontWall.moveTo(groundPts[0].x, groundPts[0].y);
      for (let i = 1; i < groundPts.length; i++) {
        frontWall.lineTo(groundPts[i].x, groundPts[i].y);
      }
      for (let i = groundPts.length - 1; i >= 0; i--) {
        frontWall.lineTo(
          groundPts[i].x,
          Math.min(298, groundPts[i].y + thickness),
        );
      }
      frontWall.closePath();
      paint(frontWall, "#4a301d");

      c.save();
      c.clip(soilTop);
      grit(2800, [minX, Math.max(0, avgY - 42), maxX - minX + 16, 48]);
      c.restore();

      if (stageNum >= 4) {
        // Poured concrete plinth beam & slab aligned to ground.
        const plinthTop = buildBasePath(-3, 30);
        paint(plinthTop, "#bcc3c8");
        line(plinthTop, 0.7, "#eef4f8");
        const plinthFront = new Path2D();
        plinthFront.moveTo(groundPts[0].x, groundPts[0].y - 3);
        for (let i = 1; i < groundPts.length; i++) {
          plinthFront.lineTo(groundPts[i].x, groundPts[i].y - 3);
        }
        for (let i = groundPts.length - 1; i >= 0; i--) {
          plinthFront.lineTo(groundPts[i].x, groundPts[i].y + 2);
        }
        plinthFront.closePath();
        paint(plinthFront, "#6e7780");
        line(ground, 0.8, "#e6edf3");
      } else {
        line(ground, 0.8, "#cfa782");
      }
      c.restore();
    }

    function drawFooting(
      cx: number,
      cy: number,
      withRebar: boolean,
      pitOnly: boolean,
    ) {
      const pw = 18,
        ph = 8;
      // Excavated dark pit
      c.fillStyle = "#2c1b0f";
      c.fillRect(cx - pw / 2, cy - ph, pw, ph + 2);
      c.strokeStyle = "#62432a";
      c.lineWidth = 0.7;
      c.strokeRect(cx - pw / 2, cy - ph, pw, ph + 2);
      if (pitOnly) return;
      // Concrete PCC pad
      c.fillStyle = "#9da3a8";
      c.fillRect(cx - pw / 2 + 1.5, cy - ph + 2, pw - 3, ph - 1.5);
      if (withRebar) {
        // Horizontal rebar mesh
        c.fillStyle = "#2f363d";
        for (let r = 0; r < 4; r++) {
          c.fillRect(cx - 6 + r * 3.8, cy - ph + 2.5, 0.8, ph - 2.5);
          c.fillRect(cx - 7, cy - ph + 3 + r * 1.6, 14, 0.65);
        }
        // Vertical starter column cage + stirrups
        for (let r = 0; r < 4; r++) {
          c.fillStyle = r % 2 ? "#d7c3a8" : "#424a54";
          c.fillRect(cx - 4 + r * 2.4, cy - 30, 0.9, 26);
        }
        c.fillStyle = "#9fa6ad";
        for (let s = 0; s < 5; s++) {
          c.fillRect(cx - 5, cy - 8 - s * 4.8, 10, 0.75);
        }
      }
    }

    if (n === 16) {
      image(undefined, true);
    } else if (n > 0) {
      drawDioramaBase(n);

      // Stage 1: Survey pegs & chalk layout lines
      if (n === 1) {
        c.save();
        c.setLineDash([3, 3]);
        c.strokeStyle = "#eef6ffbb";
        c.lineWidth = 0.9;
        c.stroke(buildBasePath(-2, 26));
        c.setLineDash([]);
        for (const pt of [
          groundPts[0],
          groundPts[Math.floor(groundPts.length / 2)],
          groundPts[groundPts.length - 1],
        ]) {
          c.fillStyle = "#fff";
          c.fillRect(pt.x - 1, pt.y - 12, 2, 11);
          c.fillStyle = "#ff5a66";
          c.fillRect(pt.x - 1, pt.y - 12, 2, 3.2);
        }
        c.restore();
      }

      // Stage 2 & 3: Excavation pits along actual column positions + rebar cages
      if (n === 2 || n === 3) {
        // Foundation trench strip
        c.save();
        c.strokeStyle = "#352012";
        c.lineWidth = 4;
        c.stroke(ground);
        const colXs = postSegs.length
          ? postSegs.map((s) => ({ x: s.x1, y: s.y1 }))
          : groundPts;
        for (const pt of colXs) {
          const py = Math.min(maxY - 2, pt.y - 4);
          drawFooting(pt.x, py, n === 3, n === 2);
          // Back row footing in perspective
          drawFooting(
            Math.min(288, pt.x + 11),
            Math.max(40, py - 18),
            n === 3,
            n === 2,
          );
        }
        c.restore();
      }

      // Stage 4: Plinth starter bars protruding at column bases
      if (n === 4) {
        for (const s of postSegs) {
          for (let r = 0; r < 3; r++) {
            c.fillStyle = r === 1 ? "#d4c3aa" : "#444c54";
            c.fillRect(s.x1 - 2 + r * 1.8, s.y1 - 15, 0.9, 13);
          }
        }
      }

      // Stages 5-7: Structural columns, beams, and floor-by-floor skeleton
      if (n >= 5 && n <= 7) {
        c.save();
        c.clip(outline);
        const cutoff = n === 5 ? 166 : n === 6 ? 110 : 0;
        c.save();
        c.beginPath();
        c.rect(0, cutoff, 300, 300);
        c.clip();
        c.shadowColor = "#0009";
        c.shadowOffsetX = 2.5;
        c.shadowOffsetY = 2.5;
        c.shadowBlur = 4;
        line(posts, 6.6, "#646d75");
        c.shadowColor = "transparent";
        line(posts, 4.6, "#cfd5da");
        if (n >= 6) {
          line(slabs, 6.5, "#788088");
          line(slabs, 3.2, "#dce1e5");
        }
        c.restore();

        if (n < 7) {
          // Protruding vertical rebar cages above current pour level
          c.save();
          c.beginPath();
          c.rect(0, Math.max(0, cutoff - 36), 300, 38);
          c.clip();
          line(posts, 3.4, "#4e565e");
          line(posts, 1.4, "#1e2630");
          c.setLineDash([0.85, 3.4]);
          line(posts, 4.4, "#d8b992");
          c.restore();
        } else {
          // Stage 7: crisp architectural outline wireframe over full frame
          c.setLineDash([2.5, 2.5]);
          line(outline, 0.9, "#9ec9e6");
          line(openings, 0.7, "#9ec9e688");
          c.setLineDash([]);
        }
        c.restore();
      }

      // Stages 8-15: Brickwork, special features, roof, MEP, plaster, primer, paint, finishing
      if (n >= 8) {
        c.save();
        c.clip(outline);
        // Running-bond clay brick masonry base
        c.fillStyle = "#c49c7d";
        c.fillRect(0, 0, 300, 300);
        for (let row = 0; row < 68; row++) {
          for (let x = -(row % 2) * 5.5; x < 300; x += 11) {
            c.fillStyle =
              "hsl(" +
              Math.floor(11 + random() * 10) +
              " 48% " +
              Math.floor(33 + random() * 14) +
              "%)";
            c.fillRect(x, row * 4.4, 10.6, 3.95);
            c.fillStyle = "#0003";
            c.fillRect(x, row * 4.4 + 3.45, 10.6, 0.55);
          }
        }
        grit(2600);
        // Visible structural slab bands between brick floors
        line(slabs, 3.5, "#8f9499");
        line(slabs, 1.1, "#cfd4d8");

        // Stage 12+: Grey cement plaster & white primer
        if (n >= 12) {
          image(outline);
          c.fillStyle = n === 13 ? "#f4f6f8cc" : "#7e848b80";
          c.fillRect(0, 0, 300, 300);
          grit(2000);
        }

        // Stage 14+: Exterior genuine colour paint
        if (n >= 14) {
          image(outline, true);
        }

        // Window/balcony openings remain recessed dark architectural voids until Stage 15
        if (n < 15) {
          paint(openings, "#1b232c");
          line(openings, 1.1, "#b8b2aa");
        }

        // Stage 9: Integrated project-specific structural feature highlight
        if (n === 9) {
          c.save();
          if (feature === "lift") {
            const shaftX = Math.round((minX + maxX) * 0.42);
            const shaftTop = Math.max(26, Math.round(avgY - 210));
            c.fillStyle = "#0f2438cc";
            c.fillRect(shaftX, shaftTop, 28, avgY - shaftTop - 16);
            c.strokeStyle = "#7dd3fc";
            c.lineWidth = 1.2;
            c.strokeRect(shaftX, shaftTop, 28, avgY - shaftTop - 16);
            c.fillStyle = "#bae6fd55";
            c.fillRect(shaftX + 4, shaftTop + 55, 20, 28);
            c.strokeRect(shaftX + 4, shaftTop + 55, 20, 28);
          } else if (feature === "stairs") {
            const sx = Math.round(minX + (maxX - minX) * 0.32);
            const sy = Math.round(avgY - 20);
            c.fillStyle = "#0e1a28cc";
            c.fillRect(sx - 4, sy - 64, 62, 74);
            c.strokeStyle = "#7dd3fc";
            c.lineWidth = 1;
            c.strokeRect(sx - 4, sy - 64, 62, 74);
            for (let s = 0; s < 8; s++) {
              c.fillStyle = "#e2e8f0";
              c.fillRect(sx + s * 6.5, sy - s * 7.5, 9, 6);
              c.strokeStyle = "#60a5fa";
              c.lineWidth = 0.7;
              c.strokeRect(sx + s * 6.5, sy - s * 7.5, 9, 6);
            }
          } else {
            line(openings, 1.4, "#8fd3ff");
          }
          c.restore();
        }

        // Stage 11: Integrated MEP plumbing (blue) & electrical (amber) lines on structure
        if (n === 11) {
          c.save();
          const risers =
            postSegs.length >= 2
              ? [postSegs[0], postSegs[Math.floor(postSegs.length / 2)], postSegs[postSegs.length - 1]]
              : [{ x1: minX + 40, y1: avgY - 10, x2: minX + 40, y2: 75 }];
          c.strokeStyle = "#4aa8ff";
          c.lineWidth = 1.7;
          for (const seg of risers) {
            c.beginPath();
            c.moveTo(seg.x1 + 5, seg.y1 - 8);
            c.lineTo(seg.x2 + 5, seg.y2 + 12);
            c.stroke();
          }
          c.setLineDash([3, 3]);
          c.strokeStyle = "#ffd166";
          c.lineWidth = 1.4;
          c.stroke(slabs);
          c.setLineDash([]);
          for (const seg of risers) {
            c.fillStyle = "#ffd166";
            c.beginPath();
            c.arc(seg.x1 + 14, (seg.y1 + seg.y2) * 0.5, 2.4, 0, Math.PI * 2);
            c.fill();
          }
          c.restore();
        }

        c.restore();

        // Roof layer from Stage 10 onward
        if (n >= 10) {
          image(roof, n >= 14);
          if (n === 10) {
            line(roof, 0.9, "#d8e1e8");
          }
        }
        // Final doors, railings, gates, compound wall at Stage 15
        if (n === 15) {
          image(finish, true);
          image(openings, true);
        }
      }
    }
    cache.set(n, buffer);
    return buffer;
  }

  return (progress: number) => {
    const pos = progress * 16,
      from = Math.min(15, Math.floor(pos)),
      f = pos - from;
    for (const key of cache.keys())
      if (key < from - 1 || key > from + 2) cache.delete(key);
    const prev = frame(from),
      next = frame(from + 1);
    const reveal =
      from < 4
        ? f * 0.72
        : from === 8 || from === 10
          ? Math.min(1, f * 1.35)
          : f;
    const edge = Math.round(h * (1 - reveal)),
      feather = Math.min(16, edge, h - edge);
    ctx.clearRect(0, 0, w, h);
    if (from === 15) {
      ctx.drawImage(prev, 0, 0, w, h);
      ctx.globalAlpha = f;
      ctx.drawImage(next, 0, 0, w, h);
      ctx.globalAlpha = 1;
      return;
    }
    if (edge > 0) ctx.drawImage(prev, 0, 0, w, edge, 0, 0, w, edge);
    if (edge < h)
      ctx.drawImage(next, 0, edge, w, h - edge, 0, edge, w, h - edge);
    if (from === 7 && f > 0 && f < 1) {
      const tileW = w * 0.04,
        tileH = h * 0.015;
      for (let i = 0; i < 25; i++) {
        const offset = Math.sin(i * 13 + f * 20) * tileH;
        ctx.drawImage(
          next,
          i * tileW,
          edge,
          tileW,
          tileH,
          i * tileW,
          edge - Math.abs(offset),
          tileW,
          tileH,
        );
      }
    }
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
      if (from >= 4 && from < 15) {
        const scan = ctx.createLinearGradient(0, edge - 12, 0, edge + 12);
        scan.addColorStop(0, "#aadfff00");
        scan.addColorStop(0.5, "#aadfff55");
        scan.addColorStop(1, "#aadfff00");
        ctx.fillStyle = scan;
        ctx.fillRect(0, edge - 12, w, 24);
      }
    }
  };
}
