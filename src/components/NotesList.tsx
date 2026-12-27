import { useLayoutEffect, useRef } from "react";
import { requestPrint, watchPrint } from "@/utils/posterLoad";
import { Link } from "react-router-dom";
import { notes } from "@/content/notes";
import { formatDate } from "@/utils/publication";

/** Date, title and one-line summary, after Craig Mod's essay index, with a small crop of the headpiece. */
export default function NotesList({ limit }: { limit?: number }) {
  // On the home page native lazy loading can start all three thumbnails while
  // the reader is still waiting for the first row of posters.
  const list = useRef<HTMLOListElement>(null);
  useLayoutEffect(() => {
    if (limit) return watchPrint(list.current!);
  }, [limit]);

  return (
    <ol ref={list} className={limit ? "note-previews" : undefined} onFocus={limit ? () => requestPrint(list.current!) : undefined}>
      {notes.slice(0, limit).map((note) => (
        <li key={note.slug} className="rule-t relative py-5 first:pt-0 first:before:hidden">
          <Link to={`/notes/${note.slug}`} className="group grid gap-x-6 gap-y-3 sm:grid-cols-[minmax(0,1fr)_168px] sm:items-center">
            <div>
              <p className="font-type text-[14px] leading-5 text-[var(--ink-soft)]">{formatDate(note.date)}</p>
              <h3 className="mt-1.5 text-[22px] font-medium leading-[1.3] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                {note.title}
              </h3>
              <p className="mt-1.5 max-w-[62ch] text-[17px] leading-[1.55] text-[var(--ink-soft)]">{note.summary}</p>
            </div>
            <img {...(limit ? { "data-src": note.banner } : { src: note.banner })} alt="" className="headpiece order-first aspect-[3/1] w-full object-cover sm:order-none" loading="lazy" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
