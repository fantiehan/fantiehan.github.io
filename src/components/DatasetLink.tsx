import ButterflyMark from "@/components/ButterflyMark";
import type { Publication } from "@/content/types";
import { cn } from "@/lib/utils";
import { formatDate } from "@/utils/publication";

/** A small inscription outside the artwork. Extensions credit the original dataset by name. */
export default function DatasetLink({ item, className }: { item: Publication; className?: string }) {
  const { dataset } = item;
  if (!dataset) return null;

  const original = item.id === dataset.publicationId;
  const total = dataset.downloads.toLocaleString("en-US");
  return (
    <a
      href={dataset.url}
      target="_blank"
      rel="noreferrer"
      title={`${dataset.name} on Hugging Face · ${total} downloads as of ${formatDate(dataset.date)}`}
      className={cn(
        "group flex min-h-6 w-fit items-center gap-1.5 text-[14px] leading-5 text-[var(--ink-soft)] hover:text-[var(--accent)]",
        className,
      )}
    >
      <ButterflyMark className="h-4 w-4 shrink-0 -rotate-12" />
      <span>
        <i>{dataset.milestone}+ downloads</i>{" "}
        <span className="whitespace-nowrap">
          <i>{original ? "on" : "for"}</i>{" "}
          <span className="font-medium text-[var(--link)] group-hover:text-[var(--accent)]">
            {original ? "Hugging Face" : dataset.name}
          </span>
        </span>
      </span>
    </a>
  );
}
