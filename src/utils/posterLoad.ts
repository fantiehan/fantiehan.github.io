// One speculative print at a time leaves bandwidth for the type, the signature and the
// current row. Moving toward a plate or interacting with it bypasses that queue.
const nearby = new Set<Element>();
let preparing = false;

function forget(group: Element) {
  nearby.delete(group);
  ahead?.unobserve(group);
  approaching?.unobserve(group);
}

function reveal(group: Element) {
  forget(group);
  const images = group.querySelectorAll<HTMLImageElement>("img[data-src]");
  for (const image of images) {
    if (!image.hasAttribute("src")) image.src = image.dataset.src!;
  }
  return images;
}

async function prepareNext() {
  if (preparing) return;
  preparing = true;
  while (nearby.size) {
    const plate = nearby.values().next().value!;
    const images = reveal(plate);
    // Do not let a missing or stalled image hold the rest of the shelf.
    let timer: number | undefined;
    await Promise.race([
      Promise.allSettled([...images].map((image) => image.decode?.())),
      new Promise((resolve) => { timer = window.setTimeout(resolve, 900); }),
    ]);
    window.clearTimeout(timer);
  }
  preparing = false;
}

const ahead = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && target.isConnected && !target.querySelector("img[src]")) nearby.add(target);
    else nearby.delete(target);
  }
  void prepareNext();
}, { rootMargin: "1000px 0px" });

const approaching = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting && target.isConnected) reveal(target);
  }
}, { rootMargin: "80px 0px" });

export function watchPrint(plate: HTMLElement) {
  if (!ahead || !approaching) {
    reveal(plate);
    return;
  }
  ahead.observe(plate);
  approaching.observe(plate);
  return () => forget(plate);
}

export function requestPrint(plate: HTMLElement) {
  if (!plate.querySelector("img[src]")) reveal(plate);
}

// A print preview can include plates that never crossed the viewport.
window.addEventListener("beforeprint", () => {
  document.querySelectorAll(".poster-plate, .note-previews").forEach(reveal);
});
