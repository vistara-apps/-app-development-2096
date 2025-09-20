import React, { useState } from 'react';
import { Play, Pause, Heart, Share2, DollarSign } from 'lucide-react';
import { Release } from '../types';
import { SupportButton } from './SupportButton';

interface TrackCardProps {
  track: Release;
  variant: 'withPlayButton' | 'withSupportButton';
  onViewArtist: (artistId: string) => void;
}

export function TrackCard({ track, variant, onViewArtist }: TrackCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleShare = () => {
    // Share to Farcaster
    const text = `🎵 Currently vibing to "${track.title}" by ${track.artistName} on @SoundSync`;
    const url = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="glass rounded-xl p-4 sm:p-6 card-hover group">
      <div className="relative mb-4">
        <img
          src={track.coverArtUrl}
          alt={track.title}
          className="w-full aspect-square object-cover rounded-lg"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
          <button
            onClick={handlePlay}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/90 flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 sm:w-8 sm:h-8 text-gray-900 ml-0.5" />
            ) : (
              <Play className="w-6 h-6 sm:w-8 sm:h-8 text-gray-900 ml-1" />
            )}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-white text-base sm:text-lg mb-1 line-clamp-1">
            {track.title}
          </h3>
          <button
            onClick={() => onViewArtist(track.artistId)}
            className="text-sm text-white/70 hover:text-white transition-colors"
          >
            {track.artistName}
          </button>
        </div>

        <div className="flex flex-wrap gap-1">
          {track.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/80"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full transition-colors ${
                isLiked ? 'bg-red-500 text-white' : 'bg-white/10 text-white/70 hover:text-white'
              }`}
            >
              <Heart className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white/10 text-white/70 hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {variant === 'withSupportButton' && (
            <SupportButton
              artistId={track.artistId}
              variant="oneTime"
              size="sm"
            />
          )}
        </div>
      </div>
    </div>
  );
}