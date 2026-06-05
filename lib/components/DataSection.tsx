import React from 'react';
import { GameDetails, TimelineEvent } from '@/lib/data';

interface DataSectionProps {
  gameDetails: GameDetails[];
  timeline: TimelineEvent[];
  highlightedStat: string | null;
}

export default function DataSection({ gameDetails, timeline, highlightedStat }: DataSectionProps) {
  return (
    <div className="mt-16 border-t border-gray-200 pt-8">
      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">The Series So Far &amp; What's Next</h2>

      {/* Game Details Table */}
      <div className="mb-10">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Game Results</h3>
        <div className="space-y-4">
          {gameDetails.map((game, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border ${highlightedStat === `game${game.gameNumber}Detail` ? 'border-blue-400 bg-blue-50' : 'border-gray-200'} transition-colors duration-500`}
              id={`game-detail-${game.gameNumber}`}
            >
              <div className="flex flex-wrap justify-between items-center">
                <span className="font-bold text-gray-900">Game {game.gameNumber}: {game.score}</span>
                <span className="text-sm text-gray-500">{game.date} — {game.location}</span>
              </div>
              <p className="text-gray-700 mt-1">Top scorer: {game.topScorer.name} ({game.topScorer.points} pts)</p>
              <p className="text-gray-500 text-sm italic">Key moment: {game.keyMoment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Timeline */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Remaining Schedule</h3>
        <ul className="space-y-2">
          {timeline.map((event, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2 ${highlightedStat === event.id ? 'bg-yellow-100 px-2 py-1 rounded' : ''} transition-colors duration-300`}
            >
              <span className="font-bold text-blue-900 min-w-[100px]">{event.label}</span>
              <span className="text-gray-700">{event.description}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Simple chart-like visual: bar showing Knicks 13-game streak */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Postseason Win Streak</h3>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-blue-900">13</span>
          <span className="text-sm text-gray-500">consecutive wins (2nd longest in NBA history)</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
          <div
            className="bg-blue-700 h-3 rounded-full"
            style={{ width: `${(13/17)*100}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">13 of 17 possible (record: 17 by 2017 Warriors)</p>
      </div>
    </div>
  );
}
