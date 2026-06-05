'use client';

import { useState, useRef } from 'react';
import { getArticleData, getGameDetails, getSeriesTimeline } from '@/lib/data';
import Hero from '@/lib/components/Hero';
import NarrativeBlock from '@/lib/components/NarrativeBlock';
import DataSection from '@/lib/components/DataSection';

export default function Home() {
  const article = getArticleData();
  const gameDetails = getGameDetails();
  const timeline = getSeriesTimeline();

  const dataSectionRef = useRef<HTMLDivElement>(null);
  const [highlightedStat, setHighlightedStat] = useState<string | null>(null);

  const handleStatClick = (statId: string) => {
    setHighlightedStat(statId);
    if (dataSectionRef.current) {
      dataSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    // Clear highlight after 3 seconds
    setTimeout(() => setHighlightedStat(null), 3000);
  };

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(!saved);
    if (!saved) {
      localStorage.setItem('knicks_finals_saved', 'true');
    } else {
      localStorage.removeItem('knicks_finals_saved');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Knicks take 2-0 NBA Finals lead',
        text: article.lede,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Link copied to clipboard!');
      });
    }
  };

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-[720px] mx-auto">
        <Hero
          title={article.title}
          subtitle={article.subtitle}
          heroNumber={article.heroNumber}
          heroLabel={article.heroLabel}
          lede={article.lede}
        />

        <NarrativeBlock
          paragraphs={article.narrativeParagraphs}
          onStatClick={handleStatClick}
          highlightedStat={highlightedStat}
        />

        <div className="mt-12 flex justify-between items-center">
          <button
            onClick={handleSave}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {saved ? '★ Saved' : '☆ Save for later'}
          </button>
          <button
            onClick={handleShare}
            className="text-sm text-gray-600 hover:text-gray-800 font-medium"
          >
            Share
          </button>
        </div>

        <div ref={dataSectionRef}>
          <DataSection
            gameDetails={gameDetails}
            timeline={timeline}
            highlightedStat={highlightedStat}
          />
        </div>
      </div>
    </main>
  );
}
