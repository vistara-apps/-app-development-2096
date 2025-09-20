import React from 'react';
import { Artist, Release } from '../types';
import { TrackCard } from './TrackCard';
import { SupportButton } from './SupportButton';
import { ExternalLink, MapPin, Calendar } from 'lucide-react';

interface ArtistProfileProps {
  artist: Artist;
  tracks: Release[];
}

export function ArtistProfile({ artist, tracks }: ArtistProfileProps) {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Artist Header */}
      <div className="glass rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <img
            src={artist.profilePicUrl}
            alt={artist.name}
            className="w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 rounded-xl object-cover mx-auto lg:mx-0"
          />
          
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              {artist.name}
            </h1>
            <p className="text-white/80 text-base sm:text-lg mb-6 max-w-2xl">
              {artist.bio}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
              <div className="flex items-center gap-4 text-sm text-white/70">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Los Angeles, CA</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined 2023</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <SupportButton
                artistId={artist.artistId}
                variant="oneTime"
                size="lg"
              />
              <SupportButton
                artistId={artist.artistId}
                variant="subscribe"
                size="lg"
              />
              
              {artist.socialLinks && (
                <a
                  href={artist.socialLinks.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Website</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Artist Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-white mb-1">12.5K</div>
          <div className="text-sm text-white/70">Followers</div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-white mb-1">89</div>
          <div className="text-sm text-white/70">Tracks</div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-white mb-1">2.1M</div>
          <div className="text-sm text-white/70">Plays</div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-white mb-1">342</div>
          <div className="text-sm text-white/70">Supporters</div>
        </div>
      </div>

      {/* Latest Releases */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Latest Releases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {tracks.map((track) => (
            <TrackCard
              key={track.releaseId}
              track={track}
              variant="withSupportButton"
              onViewArtist={() => {}}
            />
          ))}
        </div>
      </div>
    </div>
  );
}