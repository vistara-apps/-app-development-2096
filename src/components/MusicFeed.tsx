import React from 'react';
import { TrackCard } from './TrackCard';
import { Release } from '../types';

interface MusicFeedProps {
  tracks: Release[];
  onViewArtist: (artistId: string) => void;
}

export function MusicFeed({ tracks, onViewArtist }: MusicFeedProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Discover Emerging Artists
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Explore personalized music recommendations and support indie creators directly
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {tracks.map((track) => (
          <TrackCard
            key={track.releaseId}
            track={track}
            variant="withPlayButton"
            onViewArtist={onViewArtist}
          />
        ))}
      </div>
    </div>
  );
}