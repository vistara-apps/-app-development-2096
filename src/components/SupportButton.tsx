import React, { useState } from 'react';
import { DollarSign, Heart, Crown } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface SupportButtonProps {
  artistId: string;
  variant: 'oneTime' | 'subscribe';
  size?: 'sm' | 'lg';
}

export function SupportButton({ artistId, variant, size = 'sm' }: SupportButtonProps) {
  const [isSupporting, setIsSupporting] = useState(false);
  const [supported, setSupported] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSupport = async () => {
    setIsSupporting(true);
    try {
      await createSession();
      setSupported(true);
      setTimeout(() => setSupported(false), 3000);
    } catch (error) {
      console.error('Support failed:', error);
    } finally {
      setIsSupporting(false);
    }
  };

  const baseClasses = `inline-flex items-center gap-2 rounded-lg font-medium transition-all ${
    size === 'lg' ? 'px-6 py-3 text-base' : 'px-4 py-2 text-sm'
  }`;

  if (variant === 'oneTime') {
    return (
      <button
        onClick={handleSupport}
        disabled={isSupporting}
        className={`${baseClasses} ${
          supported
            ? 'bg-green-500 text-white'
            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
        } ${isSupporting ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {supported ? (
          <>
            <Heart className={`${size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} fill="currentColor" />
            <span>Supported!</span>
          </>
        ) : (
          <>
            <DollarSign className={`${size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />
            <span>{isSupporting ? 'Supporting...' : 'Support $1'}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleSupport}
      disabled={isSupporting}
      className={`${baseClasses} ${
        supported
          ? 'bg-yellow-500 text-white'
          : 'bg-white/10 text-white hover:bg-white/20'
      } ${isSupporting ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {supported ? (
        <>
          <Crown className={`${size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} fill="currentColor" />
          <span>Subscribed!</span>
        </>
      ) : (
        <>
          <Crown className={`${size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />
          <span>{isSupporting ? 'Subscribing...' : 'Subscribe $5/mo'}</span>
        </>
      )}
    </button>
  );
}