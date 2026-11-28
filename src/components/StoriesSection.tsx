import React from 'react';
import { GramTile, StoryCard, useStories } from './StoriesFeed';

// Homepage section: the newest stories, or POP's latest Instagram posts until
// the first stories come through the dashboard.
const StoriesSection: React.FC = () => {
  const { data, failed } = useStories();
  if (failed || !data || (data.stories.length === 0 && data.instagram.length === 0)) return null;
  const hasStories = data.stories.length > 0;

  return (
    <section id="stories" className="bg-pop-pinkDeep py-20 lg:py-28 text-pop-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="pop-brush text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] text-black">
              POP <span className="text-pop-cream">stories.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base lg:text-lg text-pop-cream/90">Fresh from our workshops, events and campaigns.</p>
          </div>
          <a
            href="#/stories"
            className="rounded-full bg-black px-6 py-3 text-sm sm:text-base font-semibold text-pop-cream shadow-md transition-transform hover:scale-105"
          >
            See all stories →
          </a>
        </div>

        {hasStories ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.stories.slice(0, 3).map((s) => (
              <StoryCard key={s.id} s={s} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {data.instagram.slice(0, 6).map((g) => (
              <GramTile key={g.id} g={g} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default StoriesSection;
