// app/components/rooms/crawl-space/render/NodeRenderer.ts

export type RenderNodeArgs = {
  node: any;
  ctx: CanvasRenderingContext2D;
  globalScale: number;
  focusedNodeId: string | null;
  getFuturaFamily: () => string;
  onImageLoad: () => void;
  imgCache: Map<string, HTMLImageElement>;
};

export function drawCircularImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  r: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

export function renderNodeCanvas({
  node,
  ctx,
  globalScale,
  focusedNodeId,
  getFuturaFamily,
  onImageLoad,
  imgCache,
}: RenderNodeArgs) {
  const x = (node as any).x;
  const y = (node as any).y;
  const hasThumb = !!(node as any).thumbnailSrc;
  const isHeadwaters = !!(node as any).headwaters;
  const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  // Validate coordinates early; skip draw until simulation assigns finite positions
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  // Resolve radius with safe fallback
  const rCandidate = (node as any).radius;
  const r = Number.isFinite(rCandidate)
    ? Math.max(1, Number(rCandidate))
    : (isHeadwaters ? 28 : (hasThumb ? 18 : 10));

  // Halo for headwaters
  if (isHeadwaters) {
    const grd = ctx.createRadialGradient(x, y, r, x, y, r + 14);
    grd.addColorStop(0, "rgba(255,255,255,0)");
    grd.addColorStop(1, "rgba(255,255,255,0.18)");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(x, y, r + 14, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fill (thumbnail or black)
  if (hasThumb) {
    const src = (node as any).thumbnailSrc as string;
    let img = imgCache.get(src);
    if (!img) {
      img = new Image();
      img.crossOrigin = "anonymous";
      img.src = src;
      img.onload = onImageLoad;
      imgCache.set(src, img);
    }
    if (img.complete && img.naturalWidth > 0) {
      // Paint black underlay to ensure solid interior even if image has transparency/antialias
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = "#000000";
      ctx.fill();
      drawCircularImage(ctx, img, x, y, r);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = "#000000";
      ctx.fill();
    }
  } else {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#000000";
    ctx.fill();
  }

  // 1px outline (DPR aware)
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1 / dpr;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();

  // Focus ring dotted
  if (node.id === focusedNodeId) {
    ctx.strokeStyle = "#ffffff";
    ctx.setLineDash([0.05, 2]);
    ctx.lineWidth = 1 / dpr;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Glyph/icon for non-thumbnail
  if (!hasThumb) {
    const customIcon = (node as any).icon as string | undefined;
    // Fallback glyph based on first block kind
    const blocks = (node as any).blocks as Array<{ kind: string }> | undefined;
    const kind = blocks?.[0]?.kind;
    const fallback = kind
      ? (
          {
            text: "✎",
            image: "✤",
            video: "⚡︎",
            audio: "♪",
            pdf: "⟐",
            link: "↗",
            iframe: "▣",
            component: "★",
          } as Record<string, string>
        )[kind] || "•"
      : "•";
    const glyph = customIcon ?? fallback;

    const fontSize = Math.max(12, 16 / Math.max(0.5, globalScale));
    ctx.font = `${fontSize}px serif`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(glyph, x, y + 0.5);
  }

  // Headwaters label (Futura Simplex Light, all caps)
  if (isHeadwaters) {
    const family = getFuturaFamily();
    const label = (node as any).name as string | undefined;
    if (label) {
      const text = label.toUpperCase();
      const labelSize = Math.max(14, 18 / Math.max(0.5, globalScale));
      ctx.font = `${labelSize}px ${family}, Arial, Helvetica, sans-serif`;
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const padX = 6;
      const padY = 3;
      const metrics = ctx.measureText(text);
      const w = metrics.width + padX * 2;
      const h = labelSize + padY * 2;
      const bx = x + r + 8;
      const by = y;
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(bx - padX, by - h / 2, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(text, bx, by + 1);
    }
  }
}
