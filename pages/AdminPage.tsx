
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ManageStories from '../components/admin/ManageStories';
import StoryForm from '../components/admin/StoryForm';
import type { Story } from '../types';
import { PlusIcon, BookOpenIcon, HomeIcon } from '../components/icons/Icons';

type AdminView = 'manage' | 'add' | 'edit';

const AdminPage: React.FC = () => {
  const [view, setView] = useState<AdminView>('manage');
  const [editingStory, setEditingStory] = useState<Story | null>(null);

  const handleEdit = (story: Story) => {
    setEditingStory(story);
    setView('edit');
  };

  const handleFormSuccess = () => {
    setView('manage');
    setEditingStory(null);
  };
  
  const handleAddNew = () => {
      setEditingStory(null);
      setView('add');
  }

  const renderContent = () => {
    switch (view) {
      case 'add':
        return <StoryForm onFormSuccess={handleFormSuccess} />;
      case 'edit':
        return <StoryForm storyToEdit={editingStory} onFormSuccess={handleFormSuccess} />;
      case 'manage':
      default:
        return <ManageStories onEdit={handleEdit} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <aside className="w-64 bg-white dark:bg-slate-800 p-6 shadow-lg flex flex-col">
        <h1 className="text-3xl font-bold font-playfair mb-10 text-indigo-600 dark:text-indigo-400">Admin Panel</h1>
        <nav className="flex flex-col space-y-4">
          <button onClick={() => setView('manage')} className={`flex items-center space-x-3 p-3 rounded-lg transition-colors text-lg ${view === 'manage' ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300' : 'hover:bg-slate-200 dark:hover:bg-slate-700'}`}>
            <BookOpenIcon />
            <span>Manage Stories</span>
          </button>
          <button onClick={handleAddNew} className={`flex items-center space-x-3 p-3 rounded-lg transition-colors text-lg ${view === 'add' ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300' : 'hover:bg-slate-200 dark:hover:bg-slate-700'}`}>
            <PlusIcon />
            <span>Add Story</span>
          </button>
        </nav>
        <div className="mt-auto">
             <Link to="/" className="flex items-center space-x-3 p-3 rounded-lg transition-colors text-lg hover:bg-slate-200 dark:hover:bg-slate-700">
                <HomeIcon />
                <span>Back to Site</span>
            </Link>
        </div>
      </aside>

      <main className="flex-1 p-10 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminPage;
