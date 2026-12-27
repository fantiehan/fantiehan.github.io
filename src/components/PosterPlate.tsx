import { useLayoutEffect, useRef, useState } from "react";
import type { Publication } from "@/content/types";
import { requestPrint, watchPrint } from "@/utils/posterLoad";
import { imageSizes } from "@/utils/imageSizes";
import { figureUrl } from "@/utils/publication";
import { cn } from "@/lib/utils";

type Props = {
  item: Publication;
  /** Whether a mouse is resting on the surrounding card; drives the hover swap. */
  hovered: boolean;
  compact?: boolean;
  /** Stand the print on a hand-drawn shelf line that joins its neighbours across the row. */
  ledge?: boolean;
  className?: string;
};

const SWIPE_DISTANCE = 36;

/**
 * One segment of the picture ledge. It overhangs the card by half the grid gap on each side and
 * both ends sit at the same height, so neighbouring segments meet as one wobbly line. The shelf
 * container clips the outer overhang so the line ends flush with the content edges.
 */
function Ledge() {
  return (
    <svg aria-hidden viewBox="0 0 300 8" preserveAspectRatio="none" className="-mx-4 block h-2 w-[calc(100%+2rem)] text-[var(--ink)]">
      <path
        d="M0 3 C 40 2, 70 5.5, 110 4 S 190 1.5, 230 3.5 S 280 4.5, 300 3"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * The paper's poster as a bare print, optionally standing on a shared ledge, with its main figure on the back.
 * Mouse: hovering the card reveals the figure. Touch: tap or swipe the plate to flip,
 * with two dots marking which side is showing. Keyboard: the plate is a toggle button.
 */
export default function PosterPlate({ item, hovered, compact = false, ledge = false, className }: Props) {
  const [flipped, setFlipped] = useState(false);
  const pointerType = useRef<string>("mouse");
  const touchStartX = useRef<number | null>(null);
  const swiped = useRef(false);
  const showFigure = flipped || hovered;
  const figure = figureUrl(item);
  const plateRef = useRef<HTMLButtonElement>(null);
  const posterSize = imageSizes[item.poster.imageUrl];
  useLayoutEffect(() => watchPrint(plateRef.current!), []);
  const [figureVisible, setFigureVisible] = useState(false);

  // The page can open while a plate is still loading. Keep the current print until
  // its replacement is available, cancelling a pending flip if the visitor turns back.
  useLayoutEffect(() => {
    if (figureVisible === showFigure) return;
    const plate = plateRef.current!;
    requestPrint(plate);
    const image = plate.querySelectorAll("img")[showFigure ? 1 : 0];
    const reveal = () => setFigureVisible(showFigure);
    if (image.complete) {
      if (image.naturalWidth) reveal();
      return;
    }
    image.addEventListener("load", reveal, { once: true });
    return () => image.removeEventListener("load", reveal);
  }, [figureVisible, showFigure]);

  return (
    <button
      ref={plateRef}
      type="button"
      onFocus={(event) => requestPrint(event.currentTarget)}
      aria-pressed={showFigure}
      aria-label={showFigure ? `Show ${item.poster.shortTitle} poster` : `Show ${item.poster.shortTitle} main figure`}
      className={cn(
        "poster-plate relative flex w-full touch-pan-y flex-col text-left",
        hovered ? "cursor-default" : "cursor-pointer",
        className,
      )}
      onPointerDown={(event) => {
        requestPrint(event.currentTarget);
        pointerType.current = event.pointerType;
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
        swiped.current = false;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const dx = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > SWIPE_DISTANCE) {
          swiped.current = true;
          setFlipped(dx < 0);
        }
      }}
      onClick={() => {
        // Mouse users already see the figure while hovering, so a click there does nothing.
        if (pointerType.current === "mouse") return;
        if (swiped.current) {
          swiped.current = false;
          return;
        }
        setFlipped((value) => !value);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setFlipped((value) => !value);
        }
      }}
    >
      {/* Every print keeps its own proportions at the full column width. */}
      <span className="relative block w-full">
        <img
          data-src={item.poster.imageUrl}
          {...posterSize}
          style={{ aspectRatio: posterSize && `${posterSize.width} / ${posterSize.height}` }}
          alt={`${item.poster.shortTitle} poster`}
          className={cn("block h-auto w-full shadow-print transition-opacity duration-500", figureVisible && "opacity-0")}
        />
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-[var(--paper-soft)] shadow-print transition-opacity duration-500",
            compact ? "p-1" : "p-3",
            figureVisible ? "opacity-100" : "opacity-0",
          )}
        >
          <img
            data-src={figure}
            {...imageSizes[figure]}
            alt={`${item.title} main figure`}
            className="h-auto w-auto max-h-full max-w-full object-contain xerox-soft"
          />
        </span>
      </span>

      {ledge ? <Ledge /> : null}

      {/* Touch screens have no hover, so mark that the plate has a second side. */}
      <span
        aria-hidden
        className={cn(
          "hidden [@media(hover:none)]:flex",
          ledge && "absolute top-full",
          compact ? "mt-1.5 gap-1" : "mt-2.5 gap-1.5",
        )}
      >
        {[false, true].map((side) => (
          <span
            key={String(side)}
            className={cn(
              "rounded-full transition-colors duration-300",
              compact ? "h-1 w-1" : "h-1.5 w-1.5",
              showFigure === side ? "bg-[var(--ink)]" : "bg-[var(--line)]",
            )}
          />
        ))}
      </span>
    </button>
  );
}
