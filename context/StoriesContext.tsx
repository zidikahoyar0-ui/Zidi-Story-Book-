
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Story } from '../types';
import { INITIAL_STORIES } from '../constants';

interface StoriesContextType {
  stories: Story[];
  loading: boolean;
  getStoryById: (id: string) => Story | undefined;
  addStory: (story: Omit<Story, 'id'>) => void;
  updateStory: (id:string, updatedStory: Story) => void;
  deleteStory: (id: string) => void;
}

const StoriesContext = createContext<StoriesContextType | undefined>(undefined);

export const StoriesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedStories = localStorage.getItem('zidi_stories');
      if (storedStories) {
        setStories(JSON.parse(storedStories));
      } else {
        // Seed initial data
        const initialData = INITIAL_STORIES.map(story => ({
            ...story,
            id: Date.now().toString() + Math.random().toString(36).substring(2, 9)
        }));
        localStorage.setItem('zidi_stories', JSON.stringify(initialData));
        setStories(initialData);
      }
    } catch (error) {
      console.error("Failed to load stories from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
        try {
            localStorage.setItem('zidi_stories', JSON.stringify(stories));
        } catch(error) {
            console.error("Failed to save stories to localStorage", error);
        }
    }
  }, [stories, loading]);
  
  const getStoryById = useCallback((id: string) => {
    return stories.find(story => story.id === id);
  }, [stories]);

  const addStory = (story: Omit<Story, 'id'>) => {
    const newStory: Story = {
      ...story,
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
    };
    setStories(prevStories => [...prevStories, newStory]);
  };
  
  const updateStory = (id: string, updatedStory: Story) => {
      setStories(prevStories => prevStories.map(story => story.id === id ? updatedStory : story));
  };

  const deleteStory = (id: string) => {
    setStories(prevStories => prevStories.filter(story => story.id !== id));
  };

  const value = { stories, loading, getStoryById, addStory, updateStory, deleteStory };

  return <StoriesContext.Provider value={value}>{children}</StoriesContext.Provider>;
};

export const useStories = (): StoriesContextType => {
  const context = useContext(StoriesContext);
  if (context === undefined) {
    throw new Error('useStories must be used within a StoriesProvider');
  }
  return context;
};
