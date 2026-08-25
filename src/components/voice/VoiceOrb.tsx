import React from 'react';
import { motion } from 'motion/react';
import { Mic, Volume2, Sparkles, Loader2 } from 'lucide-react';

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

interface VoiceOrbProps {
  state: VoiceState;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const VoiceOrb: React.FC<VoiceOrbProps> = ({ state, onClick, size = 'md' }) => {
  const sizeMap = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32'
  };

  const iconSizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="relative flex items-center justify-center cursor-pointer select-none" onClick={onClick}>
      {/* Outer Pulse Waves */}
      {state === 'listening' && (
        <>
          <motion.div
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
            className={`absolute ${sizeMap[size]} rounded-full bg-rose-500/30 blur-md`}
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, delay: 0.5, ease: 'easeOut' }}
            className={`absolute ${sizeMap[size]} rounded-full bg-rose-500/20 blur-lg`}
          />
        </>
      )}

      {state === 'speaking' && (
        <>
          <motion.div
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute ${sizeMap[size]} rounded-full bg-indigo-500/30 blur-md`}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 2.0, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.4, ease: 'easeInOut' }}
            className={`absolute ${sizeMap[size]} rounded-full bg-purple-500/25 blur-lg`}
          />
        </>
      )}

      {state === 'processing' && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className={`absolute ${sizeMap[size]} rounded-full border-2 border-dashed border-indigo-400 opacity-60 scale-125`}
        />
      )}

      {/* Main Core Orb */}
      <motion.div
        animate={
          state === 'listening'
            ? { scale: [1, 1.08, 1] }
            : state === 'speaking'
            ? { scale: [1, 1.12, 0.98, 1.05, 1] }
            : state === 'processing'
            ? { scale: [0.95, 1.05, 0.95] }
            : { scale: 1 }
        }
        transition={{
          duration: state === 'speaking' ? 0.8 : 1.5,
          repeat: state !== 'idle' ? Infinity : 0,
          ease: 'easeInOut'
        }}
        className={`relative ${sizeMap[size]} rounded-full flex items-center justify-center shadow-xl transition-all ${
          state === 'listening'
            ? 'bg-gradient-to-tr from-rose-600 to-pink-500 text-white shadow-rose-500/40 ring-4 ring-rose-300 dark:ring-rose-900/50'
            : state === 'speaking'
            ? 'bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-indigo-500/50 ring-4 ring-purple-300 dark:ring-purple-900/50'
            : state === 'processing'
            ? 'bg-gradient-to-tr from-indigo-500 to-cyan-500 text-white shadow-indigo-500/30'
            : 'bg-gradient-to-tr from-slate-900 to-indigo-950 text-white hover:from-indigo-900 hover:to-indigo-800 shadow-slate-900/20'
        }`}
      >
        {state === 'listening' ? (
          <Mic className={`${iconSizeMap[size]} animate-pulse`} />
        ) : state === 'speaking' ? (
          <Volume2 className={`${iconSizeMap[size]} animate-bounce`} />
        ) : state === 'processing' ? (
          <Loader2 className={`${iconSizeMap[size]} animate-spin`} />
        ) : (
          <Sparkles className={iconSizeMap[size]} />
        )}
      </motion.div>
    </div>
  );
};
