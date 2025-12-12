
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStories } from '../context/StoriesContext';
import type { Story } from '../types';

const Sparkles: React.FC = () => {
    const sparkles = useMemo(() => Array.from({ length: 15 }).map((_, i) => {
        const style = {
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            animationDuration: `${Math.random() * 5 + 3}s`,
            animationDelay: `${Math.random() * 3}s`,
        };
        return <div key={i} className="sparkle" style={style} />;
    }), []);

    return <div className="absolute inset-0 overflow-hidden pointer-events-none">{sparkles}</div>;
};


const StoryReaderPage: React.FC = () => {
  const { storyId } = useParams<{ storyId: string }>();
  const { getStoryById } = useStories();
  const navigate = useNavigate();
  
  const [story, setStory] = useState<Story | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [animationDirection, setAnimationDirection] = useState<'next' | 'prev'>('next');
  
  const pageTurnSound = useMemo(() => new Audio('https://www.soundjay.com/misc/sounds/page-turn-1.mp3'), []);

  useEffect(() => {
    if (storyId) {
      const foundStory = getStoryById(storyId);
      if (foundStory) {
        setStory(foundStory);
      } else {
        navigate('/');
      }
    }
  }, [storyId, getStoryById, navigate]);

  if (!story) {
    return <div className="flex items-center justify-center min-h-screen">Loading story...</div>;
  }
  
  const totalPages = story.pages.length;

  const handlePageTurn = (direction: 'next' | 'prev') => {
    if (isTurning) return;

    const nextPage = direction === 'next' ? currentPage + 1 : currentPage - 1;
    if (nextPage >= 0 && nextPage < totalPages) {
      pageTurnSound.currentTime = 0;
      pageTurnSound.play().catch(e => console.error("Error playing sound:", e));

      setIsTurning(true);
      setAnimationDirection(direction);
      setCurrentPage(nextPage);
      setTimeout(() => setIsTurning(false), 500); // Animation duration
    }
  };
  
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-4 font-cormorant relative overflow-hidden"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="https://videos.pexels.com/video-files/853870/853870-hd_1920_1080_25fps.mp4"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 z-0" />
      <Sparkles />
      <div className="w-full max-w-4xl bg-transparent p-6 relative aspect-[4/3] flex flex-col z-10">
        <header className="flex justify-between items-center mb-4 pb-2">
          <h1 className="text-3xl font-bold font-playfair text-white drop-shadow-md">{story.title}</h1>
          <div className="text-md text-white bg-black bg-opacity-20 px-3 py-1 rounded-full">
            Page {currentPage + 1} of {totalPages}
          </div>
        </header>

        <main className="flex-grow relative overflow-hidden rounded-md shadow-2xl">
            <div
              key={currentPage}
              className={`w-full h-full p-8 sm:p-12 text-xl overflow-y-auto lined-paper ${animationDirection === 'next' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}
            >
              {story.pages[currentPage]}
            </div>
        </main>
        
        <footer className="mt-6 flex justify-between items-center">
            <Link to="/" className="bg-white/80 backdrop-blur-sm hover:bg-white text-slate-800 font-bold py-2 px-4 rounded-lg transition-colors shadow-lg">
                Back to Story List
            </Link>
            <div className="flex gap-4">
                <button 
                    onClick={() => handlePageTurn('prev')}
                    disabled={currentPage === 0 || isTurning}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-all shadow-lg transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:transform-none"
                    aria-label="Previous Page"
                >
                    Previous
                </button>
                <button 
                    onClick={() => handlePageTurn('next')}
                    disabled={currentPage === totalPages - 1 || isTurning}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-all shadow-lg transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:transform-none"
                    aria-label="Next Page"
                >
                    Next
                </button>
            </div>
        </footer>
      </div>
    </div>
  );
};

export default StoryReaderPage;
