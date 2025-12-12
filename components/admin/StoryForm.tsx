
import React, { useState, useEffect } from 'react';
import { useStories } from '../../context/StoriesContext';
import type { Story } from '../../types';
import { PlusIcon, TrashIcon } from '../icons/Icons';

interface StoryFormProps {
    storyToEdit?: Story | null;
    onFormSuccess: () => void;
}

const StoryForm: React.FC<StoryFormProps> = ({ storyToEdit, onFormSuccess }) => {
    const { addStory, updateStory } = useStories();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [thumbnail, setThumbnail] = useState('');
    const [pages, setPages] = useState<string[]>(['']);
    const [error, setError] = useState('');

    const isEditing = !!storyToEdit;

    useEffect(() => {
        if (isEditing && storyToEdit) {
            setTitle(storyToEdit.title);
            setDescription(storyToEdit.description);
            setThumbnail(storyToEdit.thumbnail);
            setPages(storyToEdit.pages.length > 0 ? storyToEdit.pages : ['']);
        }
    }, [storyToEdit, isEditing]);

    const handlePageChange = (index: number, value: string) => {
        const newPages = [...pages];
        newPages[index] = value;
        setPages(newPages);
    };

    const addPage = () => {
        setPages([...pages, '']);
    };
    
    const removePage = (index: number) => {
        if(pages.length > 1) {
            const newPages = pages.filter((_, i) => i !== index);
            setPages(newPages);
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setThumbnail(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!title || !description || !thumbnail || pages.some(p => !p.trim())) {
            setError('All fields, including all pages, must be filled out.');
            return;
        }
        setError('');

        const storyData = { title, description, thumbnail, pages: pages.map(p => p.trim()) };

        if(isEditing && storyToEdit) {
            updateStory(storyToEdit.id, {...storyData, id: storyToEdit.id});
        } else {
            addStory(storyData);
        }
        onFormSuccess();
    };

    return (
        <div>
            <h2 className="text-4xl font-bold mb-8 font-playfair">{isEditing ? 'Edit Story' : 'Add New Story'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
                {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">{error}</div>}
                
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Story Title</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Short Description</label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>

                <div>
                    <label htmlFor="thumbnail" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Thumbnail Image</label>
                    <div className="mt-1 flex items-center">
                        <input 
                            type="file" 
                            id="thumbnail" 
                            accept="image/*"
                            onChange={handleImageUpload} 
                            className="block w-full text-sm text-slate-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-full file:border-0
                                file:text-sm file:font-semibold
                                file:bg-indigo-50 file:text-indigo-700
                                hover:file:bg-indigo-100
                                dark:file:bg-indigo-900 dark:file:text-indigo-300" 
                        />
                    </div>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        Upload an image from your device to use as the cover.
                    </p>
                    
                    {thumbnail && (
                        <div className="mt-4">
                            <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Preview:</span>
                            <div className="relative w-full max-w-xs aspect-[3/4] rounded-lg overflow-hidden border-2 border-slate-200 dark:border-slate-600 bg-slate-100 dark:bg-slate-700">
                                <img 
                                    src={thumbnail} 
                                    alt="Preview" 
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.currentTarget.src = "https://placehold.co/600x800?text=Invalid+Image";
                                    }} 
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Story Pages</label>
                    {pages.map((page, index) => (
                        <div key={index} className="flex items-center space-x-2 mt-2">
                            <textarea value={page} onChange={(e) => handlePageChange(index, e.target.value)} rows={4} placeholder={`Page ${index + 1} content`} className="flex-grow block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                            <button type="button" onClick={() => removePage(index)} disabled={pages.length <= 1} className="p-2 text-red-500 hover:text-red-700 disabled:text-slate-400 disabled:cursor-not-allowed">
                                <TrashIcon />
                            </button>
                        </div>
                    ))}
                    <button type="button" onClick={addPage} className="mt-2 flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-semibold">
                        <PlusIcon />
                        <span>Add Page</span>
                    </button>
                </div>
                
                <div className="flex justify-end space-x-4">
                    <button type="button" onClick={onFormSuccess} className="py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                        Cancel
                    </button>
                    <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                        {isEditing ? 'Save Changes' : 'Create Story'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default StoryForm;
