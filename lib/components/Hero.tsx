import React from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  heroNumber: string;
  heroLabel: string;
  lede: string;
}

export default function Hero({ title, subtitle, heroNumber, heroLabel, lede }: HeroProps) {
  return (
    <div className="mb-12">
      <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight text-gray-900 mb-3">
        {title}
      </h1>
      <p className="font-serif text-xl sm:text-2xl text-gray-600 italic mb-6 max-w-[600px]">
        {subtitle}
      </p>
      <div className="my-8 flex items-end gap-3">
        <span className="text-8xl sm:text-9xl font-bold text-blue-900 leading-none">
          {heroNumber}
        </span>
        <span className="text-lg uppercase tracking-widest text-gray-500 pb-2">
          {heroLabel}
        </span>
      </div>
      <p className="font-serif text-lg leading-relaxed text-gray-700 max-w-[640px]">
        {lede}
      </p>
    </div>
  );
}
