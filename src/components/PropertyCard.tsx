import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/content/properties";
import { img } from "@/lib/utils";
import { Icon } from "./Icon";

/** A property card using the genuine photograph of the home. Links to the property's own page. */
export function PropertyCard({ p, compact }: { p: Property; compact?: boolean }) {
  const href = `/accommodation/${p.slug}/`;
  const beds = Number(p.facts.find((f) => /bedroom/.test(f))?.match(/\d+/)?.[0] ?? 0);
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={img(p.photos[0])} alt={`The front of the ${p.title.toLowerCase()} in ${p.town}`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="chip absolute left-4 top-4 bg-white/95 text-ink-900 shadow-sm">
          <Icon name="pin" className="size-3.5 text-brand-600" /> {p.town}
        </span>
        {beds > 0 && (
          <span className="chip absolute right-4 top-4 bg-ink-950 text-white">
            {beds} bed{beds > 1 ? "s" : ""}
          </span>
        )}
        <span className="chip absolute bottom-4 right-4 bg-ink-950/75 text-white">
          <Icon name="image" className="size-3.5" /> {p.rooms.length + p.photos.length} photos
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold">
            <Link href={href} className="after:absolute after:inset-0 hover:text-brand-600">
              {p.name}
            </Link>
          </h3>
          <span className="chip shrink-0 bg-[#e3f4ea] text-[#1f7a46]">{p.status}</span>
        </div>
        <p className="mt-1 font-semibold text-ink-600">{p.title}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.facts.map((f) => (
            <li key={f} className="chip bg-mint-100 text-ink-700">
              {f}
            </li>
          ))}
        </ul>
        {!compact && <p className="mt-4 text-sm leading-relaxed text-ink-600">{p.occupancy}.</p>}
        <p className="mt-3 text-xs font-semibold text-ink-500">
          Availability last reviewed {new Date(p.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <span className="link-arrow mt-auto pt-5 text-sm">
          See this home <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
