
import React from 'react';
import { useStories } from '../context/StoriesContext';
import { Link } from 'react-router-dom';

const StoryCard: React.FC<{ story: import('../types').Story }> = ({ story }) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group">
    <img 
      src={story.thumbnail} 
      alt={story.title} 
      className="w-full h-64 object-cover" 
      onError={(e) => {
        e.currentTarget.src = "https://placehold.co/600x400?text=Image+Not+Found";
      }}
    />
    <div className="p-6">
      <h3 className="text-2xl font-bold font-playfair mb-2 text-slate-800 dark:text-white">{story.title}</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-4 h-20 overflow-hidden">{story.description}</p>
      <Link 
        to={`/story/${story.id}`} 
        className="inline-block bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-transform duration-300 group-hover:scale-110"
      >
        Read Story
      </Link>
    </div>
  </div>
);

const HomePage: React.FC = () => {
  const { stories, loading } = useStories();

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 p-4 sm:p-8">
      <header className="text-center my-8 sm:my-16">
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-playfair bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent animate-gradient-x">
          Zidi Story Book
        </h1>
        <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-400 mt-4">
          Select a Story to Read
        </p>
      </header>

      <main className="container mx-auto">
        {loading ? (
          <div className="text-center">Loading stories...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {stories.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        )}
      </main>
        <footer className="text-center mt-16 pb-8">
            <Link to="/admin" className="text-indigo-500 hover:text-indigo-400">
                Admin Panel
            </Link>
        </footer>
    </div>
  );
};

export default HomePage;
