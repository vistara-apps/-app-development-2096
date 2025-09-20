import React from 'react';
import { SocialFeedItem } from './SocialFeedItem';
import { SocialPost } from '../types';

interface SocialFeedProps {
  posts: SocialPost[];
  onViewArtist: (artistId: string) => void;
}

export function SocialFeed({ posts, onViewArtist }: SocialFeedProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Social Listening
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          See what your friends are listening to and discover music through your network
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-4">
        {posts.map((post) => (
          <SocialFeedItem
            key={post.id}
            post={post}
            variant={post.type}
            onViewArtist={onViewArtist}
          />
        ))}
      </div>
    </div>
  );
}