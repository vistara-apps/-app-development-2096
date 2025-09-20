import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { MusicFeed } from './components/MusicFeed';
import { ArtistProfile } from './components/ArtistProfile';
import { SocialFeed } from './components/SocialFeed';
import { mockArtists, mockTracks, mockSocialPosts } from './data/mockData';

export default function App() {
  const [activeView, setActiveView] = useState<'feed' | 'artist' | 'social'>('feed');
  const [selectedArtist, setSelectedArtist] = useState(mockArtists[0]);

  const handleViewArtist = (artistId: string) => {
    const artist = mockArtists.find(a => a.artistId === artistId);
    if (artist) {
      setSelectedArtist(artist);
      setActiveView('artist');
    }
  };

  return (
    <AppShell 
      activeView={activeView}
      onViewChange={setActiveView}
    >
      {activeView === 'feed' && (
        <MusicFeed 
          tracks={mockTracks}
          onViewArtist={handleViewArtist}
        />
      )}
      {activeView === 'artist' && (
        <ArtistProfile 
          artist={selectedArtist}
          tracks={mockTracks.filter(t => t.artistId === selectedArtist.artistId)}
        />
      )}
      {activeView === 'social' && (
        <SocialFeed 
          posts={mockSocialPosts}
          onViewArtist={handleViewArtist}
        />
      )}
    </AppShell>
  );
}