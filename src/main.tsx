import { profile } from "@/content/profile";
import { finishOpening } from "@/opening/state";
import { prepareType } from "@/opening/type";

// Once this module arrives, it can offer more than the HTML-only retry button.
document.getElementById("retry")?.remove();

function offerRecovery() {
  const root = document.getElementById("root")!;
  // A stalled print can leave a perfectly usable site underneath the cover.
  if (root.firstChild) return;
  const panel = document.createElement("section");
  panel.setAttribute("role", "status");
  panel.style.cssText = "margin:16vh auto;max-width:25em;padding:1em;font:20px/1.6 Georgia,serif";
  if (document.documentElement.classList.contains("dark")) panel.style.color = "#ece3d0";
  panel.innerHTML = `
    <p></p>
    <p>The page hasn't loaded yet.</p>
    <button style="color:inherit;text-decoration:underline">Retry</button> ·
    <a style="color:inherit;text-decoration:underline" href="./CV.pdf">CV (PDF)</a> ·
    <a data-email style="color:inherit;text-decoration:underline">Email</a>`;
  panel.querySelector("p")!.textContent = profile.name;
  panel.querySelector("[data-email]")!.setAttribute("href", "mailto:" + profile.email);
  const retry = panel.querySelector("button")!;
  retry.onclick = () => location.reload();
  // A late boot will replace this panel when React mounts into the same root.
  root.append(panel);
  retry.focus();
}

const SEEN_KEY = "opening-seen";

function shouldPlay() {
  if (document.hidden) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false;
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    return false;
  }
  return true;
}

// The sheet and the site download together. The sheet must be in place before
// mounting the real page, or a quick boot can flash the page over the table.
let dismiss: (() => void) | undefined;
let failed = false;
async function mountSheet() {
  if (shouldPlay()) {
    let limit: number | undefined;
    try {
      const typeLoaded = prepareType();
      const module = await Promise.race([
        import("./opening/opening"),
        new Promise<null>((resolve) => { limit = window.setTimeout(() => resolve(null), 12000); }),
      ]);
      if (module && !failed && !document.hidden) {
        const start = performance.now();
        let markVisible!: () => void;
        const painted = new Promise<void>((resolve) => { markVisible = resolve; });
        dismiss = module.playOpening(app, offerRecovery, typeLoaded, markVisible);
        // An expensive WebGL setup predicts contention with React's first commit.
        // Give the draft a chance to paint first, with a bound for hidden tabs.
        if (dismiss && performance.now() - start > 40) {
          window.clearTimeout(limit);
          await Promise.race([
            painted,
            new Promise((resolve) => { limit = window.setTimeout(resolve, 800); }),
          ]);
        }
        return;
      }
    } catch (error) {
      console.error(error);
    } finally {
      window.clearTimeout(limit);
    }
  }
  finishOpening();
}

const sheet = mountSheet();
const app = import("./boot").then(async (site) => {
  // Every route uses the caption face. Start it as soon as the CSS arrives.
  void document.fonts?.load?.('14px "Courier Prime"').catch(() => {});
  await sheet;
  return site.boot();
});
const timer = window.setTimeout(() => {
  if (!dismiss) offerRecovery();
}, 12000);
app.catch((error) => {
  failed = true;
  console.error(error);
  dismiss?.();
  offerRecovery();
}).finally(() => window.clearTimeout(timer));
