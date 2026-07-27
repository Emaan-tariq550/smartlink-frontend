import React from 'react';

/**
 * Soft animated gradient blobs used as ambient background.
 * Sizes scale down on smaller screens via responsive classes.
 */
const AnimatedBlobs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-20 -left-20 w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-primary-400/30 dark:bg-primary-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob" />
      <div className="absolute top-10 -right-16 w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-accent-400/30 dark:bg-accent-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob [animation-delay:2s]" />
      <div className="absolute bottom-0 left-1/3 w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-purple-400/20 dark:bg-purple-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob [animation-delay:4s]" />
    </div>
  );
};

export default AnimatedBlobs;