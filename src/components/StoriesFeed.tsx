import { useEffect, useState } from 'react';

// Shared by the Stories page and the homepage Stories section.
// Filled automatically by the POP Dashboard: a post shows up here when it's
// approved and its posting time comes (same moment it goes to Instagram/LinkedIn).
export const STORIES_API =
  (import.meta.env.VITE_STORIES_API as string | undefined) ??
  (import.meta.env.DEV ? 'http://127.0.0.1:3000/api/public/stories' : 'https://dashboard.pocketofpink.com/api/public/stories');

export type Story = {
  id: string;
  title: string;
  caption: string;
  date: string;
  photos: string[];
  links: { platform: string; url: string }[];
  department: string | null;
  campaign: string | null;
};
export type Gram = { id: string; caption: string; date: string; image: string; url: string };

export const niceDate = (iso: string) => new Date(iso).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' });
export const firstLine = (text: string) => text.split('\n').find((l) => l.trim()) ?? '';

export function useStories() {
  const [data, setData] = useState<{ stories: Story[]; instagram: Gram[] } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch(STORIES_API)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);
  return { data, failed };
}

export function StoryCard({ s }: { s: Story }) {
  return (
    <a href={`#/stories/${s.id}`} className="group block overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-xl">
      {s.photos[0] ? (
        <img src={s.photos[0]} alt="" className="aspect-[4/5] w-full object-cover transition-transform group-hover:scale-[1.02]" loading="lazy" />
      ) : (
        <div className="aspect-[4/5] w-full bg-pop-cream" />
      )}
      <div className="space-y-1 p-5 text-black">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pop-pinkDeep">{niceDate(s.date)}</p>
        <h3 className="text-xl font-bold leading-snug">{s.title}</h3>
        <p className="line-clamp-2 text-sm text-black/60">{firstLine(s.caption)}</p>
      </div>
    </a>
  );
}

export function GramTile({ g }: { g: Gram }) {
  return (
    <a href={g.url} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-2xl bg-white/30" title={firstLine(g.caption)}>
      <img
        src={g.image}
        alt={firstLine(g.caption).slice(0, 120)}
        className="aspect-square w-full object-cover transition-transform group-hover:scale-105"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <span className="absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
        {firstLine(g.caption)}
      </span>
    </a>
  );
}
