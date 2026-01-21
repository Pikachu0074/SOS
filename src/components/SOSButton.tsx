import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X } from 'lucide-react';

export const SOSButton = () => {
  const [isPressing, setIsPressing] = useState(false);
  const [activated, setActivated] = useState(false);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPressing && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0 && isPressing) {
      setActivated(true);
      setIsPressing(false);
    } else if (!isPressing) {
      setCountdown(3);
    }
    return () => clearInterval(interval);
  }, [isPressing, countdown]);

  const handleTouchStart = () => setIsPressing(true);
  const handleTouchEnd = () => setIsPressing(false);

  if (activated) {
    return (
      <div className="flex flex-col items-center justify-center py-8 animate-in fade-in zoom-in duration-300">
        <div className="w-48 h-48 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)] animate-pulse mb-6">
          <Bell className="w-20 h-20 text-white animate-bounce" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">SOS ACTIVATED</h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-center mb-6 max-w-xs">
          Emergency contacts have been notified with your live location.
        </p>
        <button
          onClick={() => {
            setActivated(false);
            setCountdown(3);
          }}
          className="bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <X className="w-5 h-5" />
          Cancel Alert
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-8 relative">
      {/* Ripple Effects Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          className="w-48 h-48 rounded-full bg-red-500/20 absolute"
        />
        <motion.div
          animate={{ scale: [1, 2], opacity: [0.2, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
          className="w-48 h-48 rounded-full bg-red-500/10 absolute"
        />
      </div>

      <button
        onMouseDown={handleTouchStart}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 w-48 h-48 rounded-full bg-gradient-to-b from-red-500 to-red-700 shadow-xl active:scale-95 transition-transform flex flex-col items-center justify-center border-4 border-red-400"
      >
        <AnimatePresence mode="wait">
          {isPressing ? (
            <motion.span
              key="countdown"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="text-6xl font-black text-white"
            >
              {countdown}
            </motion.span>
          ) : (
            <motion.div
              key="label"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="flex flex-col items-center"
            >
              <span className="text-4xl font-black text-white tracking-wider">SOS</span>
              <span className="text-xs font-medium text-red-100 mt-1 uppercase tracking-widest">Hold 3s</span>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
      
      <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400 font-medium">
        {isPressing ? "Keep holding to activate..." : "Press and hold for emergency"}
      </p>
    </div>
  );
};
