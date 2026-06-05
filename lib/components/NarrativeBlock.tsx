import React from 'react';

interface NarrativeParagraph {
  text: string;
  statIds?: string[];
}

interface NarrativeBlockProps {
  paragraphs: NarrativeParagraph[];
  onStatClick: (statId: string) => void;
  highlightedStat: string | null;
}

// Helper to split text and wrap interactive stat references
function renderParagraph({ text, statIds }: NarrativeParagraph, onStatClick: (id: string) => void, highlighted: string | null) {
  // If no statIds, return plain paragraph
  if (!statIds || statIds.length === 0) {
    return <p className="mb-6 text-lg leading-relaxed text-gray-800 font-serif">{text}</p>;
  }

  // For simplicity, we'll just wrap the entire paragraph and add data attributes.
  // But to make it interactive, we'll add inline clickable markers.
  // Better: split the text and insert clickable spans after key numbers.
  // Since we don't have a parser, we'll manually place markers after specific phrases.
  // This is a bit hacky but demonstrates the concept.
  // We'll create a set of replacements.
  let processedText = text;
  const markers: { phrase: string; id: string }[] = [
    // Map statIds to known phrases
    { phrase: 'Wembanyama, who finished with 29 points', id: 'wemby29' },
    { phrase: '13 straight postseason games', id: 'streak13' },
    { phrase: '21 points and 13 rebounds', id: 'towns21' },
    { phrase: 'Brunson scoring 30 points', id: 'game1Brunson30' },
    { phrase: 'just the third team', id: 'thirdTeam' },
    { phrase: 'ticket prices for Game 3', id: 'ticketPrices' },
    { phrase: 'averaged 29.5 points', id: 'wembyAvg' },
    { phrase: 'Game 3 tips at 8:30', id: 'game3Time' },
    { phrase: 'the go-ahead free throw', id: 'brunsonClutch' },
  ];

  // Replace first occurrence of each phrase with a clickable span (only if its id is in statIds)
  statIds.forEach(id => {
    const marker = markers.find(m => m.id === id);
    if (marker) {
      const idx = processedText.indexOf(marker.phrase);
      if (idx !== -1) {
        const before = processedText.slice(0, idx);
        const after = processedText.slice(idx + marker.phrase.length);
        const isHighlighted = highlighted === id;
        processedText = `${before}<span class="cursor-pointer underline decoration-dotted decoration-blue-500 ${isHighlighted ? 'bg-yellow-200' : ''}" onclick="window.__statClick && window.__statClick('${id}')" data-stat-id="${id}">${marker.phrase}</span>${after}`;
      }
    }
  });

  // We'll use dangerouslySetInnerHTML to render the HTML.
  // Attach the click handler via window variable.
  return (
    <p
      className="mb-6 text-lg leading-relaxed text-gray-800 font-serif"
      dangerouslySetInnerHTML={{ __html: processedText }}
    />
  );
}

export default function NarrativeBlock({ paragraphs, onStatClick, highlightedStat }: NarrativeBlockProps) {
  // Set up the global click handler
  if (typeof window !== 'undefined') {
    (window as any).__statClick = (id: string) => onStatClick(id);
  }

  return (
    <div className="space-y-6">
      {paragraphs.map((para, idx) => (
        <React.Fragment key={idx}>
          {renderParagraph(para, onStatClick, highlightedStat)}
        </React.Fragment>
      ))}
      <p className="text-sm text-gray-500 mt-4">
        Click highlighted stats (dotted underline) to see them in the data section below.
      </p>
    </div>
  );
}
