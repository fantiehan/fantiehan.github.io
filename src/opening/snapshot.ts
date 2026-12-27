import { profile } from "@/content/profile";

/** Where the screen sits on the sheet, in CSS pixels, and the device pixels per CSS pixel of its print. */
export type SheetFrame = { side: number; x: number; y: number; density: number };

const isClear = (colour: string) => colour === "transparent" || /^rgba\(.*[,/]\s*0\)$/.test(colour);
const urlsIn = (value: string) => [...value.matchAll(/url\("(.+?)"\)/g)].map((match) => match[1]);

type Artwork = { image?: HTMLImageElement; ready: Promise<void> };

function loadImage(src: string, mask: boolean, onLoad: (asset: Artwork) => void) {
  const image = new Image();
  // Match CSS mask-image requests so the print can share the browser's existing image.
  if (mask) image.crossOrigin = "anonymous";
  image.src = src;
  const asset: Artwork = {
    ready: image.decode().then(
      () => {
        asset.image = image;
        onLoad(asset);
      },
      () => {},
    ),
  };
  return asset;
}

/**
 * The print's canvas. It sits in the document while it is drawn on, because a canvas takes its font
 * smoothing and optical sizing from where it is. A detached one sets the same type visibly heavier.
 */
function canvasFor(frame: SheetFrame, size: number, paper: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  canvas.setAttribute("style", "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden");
  document.body.append(canvas);
  const context = canvas.getContext("2d");
  if (!context) {
    canvas.remove();
    throw new Error("Could not allocate paper canvas");
  }
  context.fillStyle = paper;
  context.fillRect(0, 0, size, size);
  const scale = size / frame.side;
  context.setTransform(scale, 0, 0, scale, frame.x * scale, frame.y * scale);
  context.textBaseline = "alphabetic";
  context.fontKerning = "normal";
  context.textRendering = "optimizeLegibility";
  return { canvas, context };
}

function wrap(context: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && context.measureText(`${line} ${word}`).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  return line ? [...lines, line] : lines;
}

const SERIF = '"Newsreader Variable", Georgia, "Songti SC", serif';

/**
 * What the sheet carries before the site has loaded: the home page's words in the page's own type,
 * roughly where they will be. The true page fades in over it before the sheet opens.
 */
export function draftPage(frame: SheetFrame, size: number, paper: string, ink: string, soft: string) {
  const { canvas, context } = canvasFor(frame, size, paper);
  const width = document.documentElement.clientWidth;
  const left = Math.max(20, (width - 1080) / 2 + 32);
  const column = Math.min(width - left * 2, 560);
  let y = 250;
  context.font = `italic 22px ${SERIF}`;
  context.fillStyle = soft;
  for (const line of wrap(context, profile.tagline, width - left * 2)) {
    context.fillText(line, left, y);
    y += 30.8;
  }
  y += 25.2;
  context.font = `18px ${SERIF}`;
  context.fillStyle = ink;
  for (const paragraph of profile.intro) {
    for (const line of wrap(context, paragraph, column)) {
      context.fillText(line, left, y);
      y += 30.6;
    }
    y += 20;
  }
  canvas.remove();
  return canvas;
}

function fontOf(style: CSSStyleDeclaration) {
  return `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
}

const ascents = new Map<string, number>();

/** From the top of a line of text to its baseline, as the browser itself lays this font out. */
function ascentOf(style: CSSStyleDeclaration) {
  const font = fontOf(style);
  const known = ascents.get(font);
  if (known !== undefined) return known;
  const holder = document.createElement("span");
  holder.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap";
  holder.style.font = font;
  const text = document.createTextNode("x");
  const mark = document.createElement("span");
  mark.style.cssText = "display:inline-block;width:0;height:0";
  holder.append(text, mark);
  document.body.append(holder);
  const range = document.createRange();
  range.selectNode(text);
  const ascent = mark.getBoundingClientRect().bottom - range.getBoundingClientRect().top;
  holder.remove();
  ascents.set(font, ascent);
  return ascent;
}

function drawText(context: CanvasRenderingContext2D, node: Text, from: number, to: number, style: CSSStyleDeclaration, density: number) {
  const range = document.createRange();
  range.setStart(node, from);
  range.setEnd(node, to);
  const rects = range.getClientRects();
  if (!rects.length) return;
  if (rects.length > 1 && to - from > 1) {
    // A word broken across two lines, at a hyphen: find the break and draw each part on its own.
    const top = rects[0].top;
    for (let split = from + 1; split < to; split++) {
      range.setEnd(node, split + 1);
      const parts = range.getClientRects();
      if (parts[parts.length - 1].top > top + 1) {
        drawText(context, node, from, split, style, density);
        drawText(context, node, split, to, style, density);
        return;
      }
    }
  }
  context.font = fontOf(style);
  context.fillStyle = style.color;
  context.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
  // The browser sets baselines on whole device pixels, and the print has to land on the same ones.
  const baseline = Math.round((rects[0].top + ascentOf(style)) * density) / density;
  context.fillText(node.data.slice(from, to), rects[0].left, baseline);
}

function drawImage(context: CanvasRenderingContext2D, image: HTMLImageElement, rect: DOMRect, style: CSSStyleDeclaration) {
  if (!image.complete || !image.naturalWidth || !rect.width) return;
  const fit = style.objectFit;
  const scale =
    fit === "cover"
      ? Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight)
      : fit === "contain"
        ? Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight)
        : 0;
  context.filter = style.filter === "none" ? "none" : style.filter;
  if (fit === "cover") {
    const [sw, sh] = [rect.width / scale, rect.height / scale];
    context.drawImage(image, (image.naturalWidth - sw) / 2, (image.naturalHeight - sh) / 2, sw, sh, rect.left, rect.top, rect.width, rect.height);
  } else if (fit === "contain") {
    const [dw, dh] = [image.naturalWidth * scale, image.naturalHeight * scale];
    context.drawImage(image, rect.left + (rect.width - dw) / 2, rect.top + (rect.height - dh) / 2, dw, dh);
  } else {
    context.drawImage(image, rect.left, rect.top, rect.width, rect.height);
  }
  context.filter = "none";
}

function drawingUrl(svg: SVGSVGElement) {
  const rect = svg.getBoundingClientRect();
  const style = getComputedStyle(svg);
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("width", `${rect.width}`);
  clone.setAttribute("height", `${rect.height}`);
  const root = getComputedStyle(document.documentElement);
  const variables = ["--paper", "--ink", "--accent"].map((name) => `${name}:${root.getPropertyValue(name)}`).join(";");
  clone.setAttribute("style", `color:${style.color};${variables}`);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`;
}

/** One repeat of the paper's grain, as a bitmap at the print's own resolution. */
function grainTile(image: HTMLImageElement, density: number) {
  const tile = document.createElement("canvas");
  tile.width = Math.round(image.naturalWidth * density);
  tile.height = Math.round(image.naturalHeight * density);
  tile.getContext("2d")!.drawImage(image, 0, 0, tile.width, tile.height);
  return { tile, width: image.naturalWidth, height: image.naturalHeight };
}

const skip = ".signature-ink, .scroll-pencil, .sr-only, [data-sheet-skip]";
const ruled = '[class*="rule-"], .rule-rows tr';
const pseudoLines = (element: Element) => ["::before", "::after"].map((pseudo) => getComputedStyle(element, pseudo)).filter((line) => line.content !== "none" && line.display !== "none");
const maskStyle = (line: CSSStyleDeclaration) => line.maskImage || line.webkitMaskImage;
const fontName = (name: string) => name.trim().replace(/["']/g, "");

function inView(element: Element, top: number, bottom: number) {
  const rect = element.getBoundingClientRect();
  if (rect.width <= 1 || rect.bottom <= top || rect.top >= bottom || element.closest(skip)) return false;
  // In particular, a poster's hidden back occupies the same rectangle as its front.
  for (let parent: Element | null = element; parent; parent = parent.parentElement) {
    const style = getComputedStyle(parent);
    if (style.visibility === "hidden" || parseFloat(style.opacity) < 0.01) return false;
  }
  return true;
}

/** Only keep artwork for this opening. The page's own images stay in the DOM. */
export function preparePrint(root: HTMLElement, frame: () => SheetFrame, changed: () => void) {
  const artwork = new Map<string, Artwork>();
  const decoded = new WeakMap<HTMLImageElement, { source: string; ready: Promise<void> }>();
  let painted = new WeakMap<HTMLImageElement, string>();
  let missing = new Set<Artwork>();
  const pendingFonts = new Set<FontFace>();
  let disposed = false;
  const getArtwork = (source: string, mask = false) => {
    let asset = artwork.get(source);
    if (!asset) {
      const url = mask ? urlsIn(source)[0] : source;
      asset = loadImage(url, mask, (loaded) => {
        if (missing.delete(loaded)) changed();
      });
      artwork.set(source, asset);
    }
    return asset;
  };

  const paperArt = (selector = ruled) => {
    const { side, y } = frame();
    const source = root.querySelector(".paper-grain");
    const grain = source ? urlsIn(getComputedStyle(source).backgroundImage).reverse().map((url) => getArtwork(url)) : [];
    const masks = new Map<string, Artwork>();
    for (const element of root.querySelectorAll(selector)) {
      if (!inView(element, -y, side - y)) continue;
      for (const line of pseudoLines(element)) {
        const source = maskStyle(line);
        if (source.startsWith("url(")) masks.set(source, getArtwork(source, true));
      }
    }
    return { grain, masks };
  };

  // The stylesheet and the first DOM commit precede boot's wait for type. Start the paper and
  // rules then, and check the actual layout again when the type has settled.
  const observer = new MutationObserver(() => {
    observer.disconnect();
    paperArt(".rule-b, .rule-l");
  });
  if (root.firstChild) paperArt(".rule-b, .rule-l");
  else observer.observe(root, { childList: true });

  const onPicture = (event: Event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.naturalWidth || painted.get(image) === image.currentSrc) return;
    if (inView(image, 0, window.innerHeight)) changed();
  };
  const onFonts = (event: FontFaceSetLoadEvent) => {
    if (event.fontfaces.some((face) => pendingFonts.has(face))) changed();
  };
  root.addEventListener("load", onPicture, true);
  document.fonts.addEventListener("loadingdone", onFonts);

  const printPage = async (size: number, paper: string) => {
    const sheet = frame();
    const { grain, masks } = paperArt();
    const drawings = new Map<SVGSVGElement, Artwork>();
    for (const svg of root.querySelectorAll("svg")) {
      if (inView(svg, -sheet.y, sheet.side - sheet.y)) drawings.set(svg, getArtwork(drawingUrl(svg)));
    }
    const assets = new Set([...grain, ...masks.values(), ...drawings.values()]);
    // Responsive SVGs can change size. Keep only the current drawings and the shared CSS art.
    for (const [url, asset] of artwork) {
      if (url.startsWith("data:image/svg+xml;charset=utf-8,") && !assets.has(asset)) artwork.delete(url);
    }
    const pending = Array.from(assets, (asset) => asset.ready);
    for (const image of root.querySelectorAll("img")) {
      const source = image.currentSrc || image.src || image.srcset;
      if (!source || !inView(image, 0, window.innerHeight)) continue;
      let picture = decoded.get(image);
      if (picture?.source !== source) {
        picture = { source, ready: image.decode() };
        decoded.set(image, picture);
      }
      pending.push(picture.ready);
    }
    // Each dependency can fail independently. A late arrival can still update the waiting sheet.
    let timer = 0;
    const timeout = new Promise((resolve) => {
      timer = window.setTimeout(resolve, 900);
    });
    await Promise.race([Promise.allSettled(pending), timeout]);
    window.clearTimeout(timer);
    if (disposed || frame() !== sheet) return;
    missing = new Set([...assets].filter((asset) => !asset.image));
    painted = new WeakMap();
    const families = new Set<string>();
    const canvas = paintPage(root, sheet, size, paper, grain, masks, drawings, painted, families);
    pendingFonts.clear();
    if (document.fonts.status === "loading") {
      const fonts = new Set([...families].flatMap((family) => family.split(",").map(fontName)));
      for (const face of document.fonts) {
        if (face.status === "loading" && fonts.has(fontName(face.family))) pendingFonts.add(face);
      }
    }
    return canvas;
  };

  const dispose = () => {
    disposed = true;
    observer.disconnect();
    root.removeEventListener("load", onPicture, true);
    document.fonts.removeEventListener("loadingdone", onFonts);
    artwork.clear();
    missing.clear();
    pendingFonts.clear();
  };
  return { printPage, dispose };
}

/** Paint the page in the browser's own layout, including the part of the sheet beyond the screen. */
function paintPage(
  root: HTMLElement, frame: SheetFrame, size: number, paper: string,
  grainImages: Artwork[], masks: Map<string, Artwork>, drawings: Map<SVGSVGElement, Artwork>,
  painted: WeakMap<HTMLImageElement, string>, families: Set<string>,
) {
  const bottom = frame.side - frame.y;
  const grain = grainImages.flatMap(({ image }) => image ? [grainTile(image, frame.density)] : []);
  // A font arriving after the first print can have a different baseline from its fallback.
  ascents.clear();

  const { canvas, context } = canvasFor(frame, size, paper);

  /** Tiles the grain from the screen's top left corner, over `area` in the page's coordinates. */
  const drawGrain = (area: { left: number; top: number; right: number; bottom: number }) => {
    for (const { tile, width, height } of grain) {
      for (let y = Math.floor(area.top / height) * height; y < area.bottom; y += height) {
        for (let x = Math.floor(area.left / width) * width; x < area.right; x += width) {
          context.drawImage(tile, x, y, width, height);
        }
      }
    }
  };
  drawGrain({ left: -frame.x, top: -frame.y, right: frame.side - frame.x, bottom });

  const tiles = new Map<HTMLImageElement, Map<string, HTMLCanvasElement>>();
  /** A hand-inked rule: its mask repeated along it, in its own colour, flipped if it is flipped. */
  const drawRule = (rect: DOMRect, line: CSSStyleDeclaration) => {
    const mask = masks.get(maskStyle(line))?.image;
    const [x, y, w, h] = [line.left, line.top, line.width, line.height].map(parseFloat);
    if (!mask || !w || !h) return;
    const [left, top] = [rect.left + x, rect.top + y];
    const [width, height] = (line.maskSize || line.webkitMaskSize).split(" ");
    // A pencil mark stretches to the result. The long divider rules repeat at a fixed width.
    const tileW = width === "100%" ? w : parseFloat(width);
    const tileH = parseFloat(height);
    const [offsetX, offsetY] = (line.maskPosition || line.webkitMaskPosition).split(" ").map(parseFloat);
    const key = `${line.backgroundColor}|${tileW}|${tileH}`;
    const variants = tiles.get(mask) ?? new Map<string, HTMLCanvasElement>();
    let tile = variants.get(key);
    if (!tile) {
      tile = document.createElement("canvas");
      tile.width = Math.round(tileW * frame.density);
      tile.height = Math.round(tileH * frame.density);
      const paint = tile.getContext("2d")!;
      paint.fillStyle = line.backgroundColor;
      paint.fillRect(0, 0, tile.width, tile.height);
      paint.globalCompositeOperation = "destination-in";
      paint.drawImage(mask, 0, 0, tile.width, tile.height);
      variants.set(key, tile);
      tiles.set(mask, variants);
    }
    context.save();
    context.beginPath();
    context.rect(left, top, w, h);
    context.clip();
    if (line.transform !== "none") {
      const matrix = new DOMMatrix(line.transform);
      context.translate(left + w / 2, top + h / 2);
      context.transform(matrix.a, matrix.b, matrix.c, matrix.d, matrix.e, matrix.f);
      context.translate(-left - w / 2, -top - h / 2);
    }
    const along = w >= h;
    const start = along ? left + (((offsetX || 0) % tileW) - tileW) : top + (((offsetY || 0) % tileH) - tileH);
    const end = along ? left + w : top + h;
    for (let at = start; at < end; at += along ? tileW : tileH) {
      if (along) context.drawImage(tile, at, top + (offsetY || 0), tileW, tileH);
      else context.drawImage(tile, left + (offsetX || 0), at, tileW, tileH);
    }
    context.restore();
  };

  const paint = (element: Element, opacity: number) => {
    if (element.matches(skip)) return;
    const style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return;
    const alpha = opacity * parseFloat(style.opacity);
    if (alpha < 0.01) return;
    const rect = element.getBoundingClientRect();
    if (rect.top > bottom) return;
    context.globalAlpha = alpha;

    if (element instanceof HTMLImageElement) {
      drawImage(context, element, rect, style);
      if (element.complete && element.naturalWidth) painted.set(element, element.currentSrc);
      return;
    }
    if (element instanceof SVGSVGElement) {
      const image = drawings.get(element)?.image;
      if (image) context.drawImage(image, rect.left, rect.top, rect.width, rect.height);
      return;
    }

    const radius = parseFloat(style.borderTopLeftRadius) || 0;
    if (!isClear(style.backgroundColor) && rect.width) {
      context.fillStyle = style.backgroundColor;
      context.beginPath();
      context.roundRect(rect.left, rect.top, rect.width, rect.height, radius);
      context.fill();
    }
    if (element.classList.contains("paper-grain")) {
      context.save();
      context.beginPath();
      context.rect(rect.left, rect.top, rect.width, rect.height);
      context.clip();
      drawGrain(rect);
      context.restore();
    }
    const border = parseFloat(style.borderTopWidth);
    if (border > 0 && style.borderBottomWidth === style.borderTopWidth && !isClear(style.borderTopColor)) {
      context.strokeStyle = style.borderTopColor;
      context.lineWidth = border;
      context.beginPath();
      context.roundRect(rect.left + border / 2, rect.top + border / 2, rect.width - border, rect.height - border, radius);
      context.stroke();
    }
    if (element.matches(ruled)) for (const line of pseudoLines(element)) drawRule(rect, line);

    let firstText = true;
    for (const child of element.childNodes) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        paint(child as Element, alpha);
        context.globalAlpha = alpha;
      } else if (child.nodeType === Node.TEXT_NODE) {
        const node = child as Text;
        if (node.data.trim()) families.add(style.fontFamily);
        for (const match of node.data.matchAll(/\S+/g)) {
          let start = match.index;
          const end = start + match[0].length;
          if (firstText && start === 0 && element.classList.contains("drop-cap")) {
            drawText(context, node, 0, 1, getComputedStyle(element, "::first-letter"), frame.density);
            start = 1;
          }
          if (start < end) drawText(context, node, start, end, style, frame.density);
          firstText = false;
        }
      }
    }

    // The small arrow on a link that leaves the site.
    const arrow = element.matches('.ink-link[target="_blank"]') ? getComputedStyle(element, "::after") : null;
    if (arrow && arrow.content !== "none") {
      const rects = element.getClientRects();
      const end = rects[rects.length - 1];
      const size = parseFloat(arrow.fontSize);
      context.font = fontOf(arrow);
      context.fillStyle = arrow.color;
      context.textAlign = "right";
      context.fillText("↗", end.right, end.top + parseFloat(style.fontSize) * 0.98 - size * 0.46);
      context.textAlign = "left";
    }
  };
  try {
    paint(root, 1);
    return canvas;
  } finally {
    canvas.remove();
    for (const { tile } of grain) tile.width = tile.height = 0;
  }
}
