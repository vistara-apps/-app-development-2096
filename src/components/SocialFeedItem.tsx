import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Play, Music } from 'lucide-react';
import { SocialPost } from '../types';

interface SocialFeedItemProps {
  post: SocialPost;
  variant: 'listening' | 'post';
  onViewArtist: (artistId: string) => void;
}

export function SocialFeedItem({ post, variant, onViewArtist }: SocialFeedItemProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleShare = () => {
    const text = `Check out this track on @SoundSync: ${post.content}`;
    const url = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="glass rounded-xl p-6 space-y-4">
      {/* User Info */}
      <div className="flex items-center gap-3">
        <img
          src={post.userAvatar}
          alt={post.username}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{post.username}</span>
            {variant === 'listening' && (
              <div className="flex items-center gap-1 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs">Live</span>
              </div>
            )}
          </div>
          <div className="text-sm text-white/70">{post.timestamp}</div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {variant === 'listening' && (
          <div className="flex items-center gap-2 text-white/80">
            <Music className="w-4 h-4" />
            <span className="text-sm">Currently listening to</span>
          </div>
        )}
        
        <p className="text-white">{post.content}</p>

        {/* Track Preview */}
        {post.track && (
          <div className="glass rounded-lg p-4 flex items-center gap-4">
            <img
              src={post.track.coverArtUrl}
              alt={post.track.title}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="font-medium text-white">{post.track.title}</div>
              <button
                onClick={() => onViewArtist(post.track!.artistId)}
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {post.track.artistName}
              </button>
            </div>
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Play className="w-4 h-4 text-white ml-0.5" />
            </button>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6 pt-2 border-t border-white/10">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 text-sm transition-colors ${
            isLiked ? 'text-red-400' : 'text-white/70 hover:text-white'
          }`}
        >
          <Heart className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} />
          <span>{likeCount}</span>
        </button>
        
        <button className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
          <MessageCircle className="w-4 h-4" />
          <span>{post.comments}</span>
        </button>
        
        <button
          onClick={handleShare}
          className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}