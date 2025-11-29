import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../lib/storage';
import type { Story } from '../lib/types';

export const Stories = () => {
  const navigate = useNavigate();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStories = () => {
      try {
        const data = storage.getStories();
        setStories(data);
      } catch (error) {
        console.error('Failed to load stories:', error);
      } finally {
        setLoading(false);
      }
    };
    loadStories();
  }, []);

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this story?')) return;
    try {
      storage.deleteStory(id);
      setStories(stories.filter((s) => s.id !== id));
    } catch (error) {
      console.error('Failed to delete story:', error);
      alert('Failed to delete story');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg sm:text-2xl font-bold text-gray-800">My Stories</h1>
            <button
              onClick={() => navigate('/studio')}
              className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              New Story
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-3 sm:p-6 lg:p-8">
        {stories.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg mb-4">No stories yet</p>
            <button
              onClick={() => navigate('/studio')}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              Create Your First Story
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {stories.map((story) => (
              <div
                key={story.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <div
                  className="aspect-[9/16] relative"
                  style={{
                    background:
                      story.config.background.type === 'gradient' ||
                      story.config.background.type === 'pattern'
                        ? story.config.background.data
                        : `url(${story.config.background.data})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  {story.config.elements.map((element) => (
                    <div
                      key={element.id}
                      className="absolute"
                      style={{
                        left: `${element.position.x}px`,
                        top: `${element.position.y}px`,
                        fontSize: `${element.style?.fontSize || 24}px`,
                        fontFamily: element.style?.fontFamily || 'Inter',
                        color: element.style?.color || '#000000',
                      }}
                    >
                      {element.type === 'text' ? element.content : element.content}
                    </div>
                  ))}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-2">
                    {story.title || 'Untitled Story'}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {new Date(story.updatedAt).toLocaleDateString()}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/studio?story=${story.id}`)}
                      className="flex-1 px-3 py-2 sm:px-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition text-xs sm:text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(story.id)}
                      className="px-3 py-2 sm:px-4 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition text-xs sm:text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
