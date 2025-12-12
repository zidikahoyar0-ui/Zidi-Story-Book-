
import React from 'react';
import { useStories } from '../../context/StoriesContext';
import type { Story } from '../../types';
import { EditIcon, DeleteIcon } from '../icons/Icons';

interface ManageStoriesProps {
    onEdit: (story: Story) => void;
}

const ManageStories: React.FC<ManageStoriesProps> = ({ onEdit }) => {
    const { stories, deleteStory, loading } = useStories();

    const handleDelete = (id: string, title: string) => {
        if(window.confirm(`Are you sure you want to delete the story "${title}"?`)){
            deleteStory(id);
        }
    }

    if (loading) return <p>Loading stories...</p>;

    return (
        <div>
            <h2 className="text-4xl font-bold mb-8 font-playfair">Manage Stories</h2>
            <div className="space-y-4">
                {stories.length > 0 ? stories.map(story => (
                    <div key={story.id} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                            <img 
                                src={story.thumbnail} 
                                alt={story.title} 
                                className="w-16 h-16 object-cover rounded"
                                onError={(e) => {
                                    e.currentTarget.src = "https://placehold.co/100x100?text=No+Img";
                                }}
                            />
                            <div>
                                <h3 className="text-xl font-bold">{story.title}</h3>
                                <p className="text-sm text-slate-500">{story.pages.length} pages</p>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button onClick={() => onEdit(story)} className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
                                <EditIcon />
                            </button>
                            <button onClick={() => handleDelete(story.id, story.title)} className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors">
                               <DeleteIcon />
                            </button>
                        </div>
                    </div>
                )) : (
                    <p className="text-center text-slate-500 py-10">No stories found. Click "Add Story" to create one.</p>
                )}
            </div>
        </div>
    );
}

export default ManageStories;
