import newsreaderItalic from "@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2?url";
import newsreaderNormal from "@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2?url";

const TYPE_WAIT = 700;
/** The page's type, fetched here because the page's own stylesheet is still on its way. */
const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";

/** Start fetching the two faces in parallel with the on-demand opening. */
export function prepareType() {
  const faces = [
    new FontFace("Newsreader Variable", `url(${newsreaderNormal}) format("woff2-variations")`, { style: "normal", weight: "200 800", unicodeRange: LATIN }),
    new FontFace("Newsreader Variable", `url(${newsreaderItalic}) format("woff2-variations")`, { style: "italic", weight: __NEWSREADER_ITALIC_WEIGHT__, unicodeRange: LATIN }),
  ];
  // These stay for good: the page's text is using them by now, and taking them away would send it back
  // to the stylesheet's copies, with a flash of fallback type while those load.
  for (const face of faces) document.fonts.add(face);

  return Promise.race([Promise.allSettled(faces.map((face) => face.load())), new Promise((resolve) => window.setTimeout(resolve, TYPE_WAIT))]);
}
