import React, { useState } from 'react';
import DonationModal from '../components/DonationModal';
import Header from '../components/Header';
import { GramTile, StoryCard, niceDate, useStories } from '../components/StoriesFeed';

// The Stories page (#/stories) and each story (#/stories/<id>).
const Stories: React.FC<{ route: string }> = ({ route }) => {
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const { data, failed } = useStories();
  const openId = route.startsWith('/stories/') ? route.slice('/stories/'.length) : null;
  const story = openId ? data?.stories.find((s) => s.id === openId) : null;

  return (
    <>
      <Header onDonateClick={() => setIsDonationModalOpen(true)} />
      <main className="min-h-screen bg-pop-pinkDeep font-sans text-pop-cream">
        <section className="pt-32 sm:pt-36 lg:pt-40 pb-10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
            {openId ? (
              <a href="#/stories" className="text-sm font-semibold underline decoration-pop-cream/60">
                ← All stories
              </a>
            ) : (
              <>
                <h1 className="pop-brush text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] text-black">
                  POP <span className="text-pop-cream">stories.</span>
                </h1>
                <p className="mt-4 max-w-2xl text-base lg:text-lg text-pop-cream/90">
                  What we've been up to: workshops, events, campaigns and the young people behind them.
                </p>
              </>
            )}
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-20">
          {failed && <p className="rounded-2xl bg-white/20 p-6 text-center">Stories couldn't load right now. Please try again later.</p>}
          {!data && !failed && <p className="py-10 text-center text-pop-cream/80">Loading stories…</p>}

          {openId && data && !story && <p className="rounded-2xl bg-white/20 p-6 text-center">This story isn't available.</p>}
          {story && (
            <article className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pop-cream/90">
                {niceDate(story.date)}
                {story.campaign ? ` · ${story.campaign}` : ''}
              </p>
              <h1 className="pop-brush text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95] text-black">{story.title}</h1>
              {story.photos.length > 0 && (
                <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
                  {story.photos.map((src, i) => (
                    <img key={i} src={src} alt="" className="h-80 sm:h-[28rem] w-auto snap-start rounded-3xl object-cover shadow-md" loading="lazy" />
                  ))}
                </div>
              )}
              <p className="max-w-3xl whitespace-pre-line rounded-3xl bg-white p-6 text-lg leading-relaxed text-black/80">{story.caption}</p>
              {story.links.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {story.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-pop-cream shadow-md transition-transform hover:scale-105"
                    >
                      See it on {l.platform === 'instagram' ? 'Instagram' : l.platform === 'linkedin' ? 'LinkedIn' : l.platform}
                    </a>
                  ))}
                </div>
              )}
            </article>
          )}

          {!openId && data && (
            <>
              {data.stories.length === 0 ? (
                <p className="rounded-3xl bg-white/20 p-8 text-center">Our first stories are on their way. In the meantime, here's what's new on Instagram 💗</p>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {data.stories.map((s) => (
                    <StoryCard key={s.id} s={s} />
                  ))}
                </div>
              )}

              {data.instagram.length > 0 && (
                <section className="mt-16 space-y-6">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h2 className="pop-brush text-4xl sm:text-5xl uppercase leading-[0.95] text-black">
                      Latest on <span className="text-pop-cream">Instagram.</span>
                    </h2>
                    <a
                      href="https://instagram.com/pocketofpink"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border-2 border-pop-cream px-5 py-2 text-sm font-semibold transition-colors hover:bg-pop-cream hover:text-black"
                    >
                      Follow @pocketofpink
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {data.instagram.map((g) => (
                      <GramTile key={g.id} g={g} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>
      <DonationModal isOpen={isDonationModalOpen} onClose={() => setIsDonationModalOpen(false)} />
    </>
  );
};

export default Stories;

