import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import html2canvas from 'html2canvas';
import EmojiPicker from 'emoji-picker-react';
import { storage } from '../lib/storage';
import type { StoryConfig, StoryElement, Background } from '../lib/types';
import { Canvas } from '../components/Canvas';
import { BackgroundPanel } from '../components/BackgroundPanel';
import { TextToolPanel } from '../components/TextToolPanel';
import { TextEditor } from '../components/TextEditor';

type EmojiClickData = {
  emoji: string;
  unified: string;
  activeSkinTone?: string;
};

export const Studio = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const storyId = searchParams.get('story');
  const canvasRef = useRef<HTMLDivElement>(null);
  const [backgrounds, setBackgrounds] = useState<Background[]>([]);
  const [config, setConfig] = useState<StoryConfig>({
    canvasSize: { width: 375, height: 667, preset: 'story' },
    background: {
      type: 'gradient',
      data: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    elements: [],
  });
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [editingElementId, setEditingElementId] = useState<string | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadBackgrounds = () => {
      const data = storage.getBackgrounds();
      setBackgrounds(data);
    };
    loadBackgrounds();
  }, []);

  useEffect(() => {
    const loadStory = () => {
      if (!storyId) return;
      setLoading(true);
      try {
        const story = storage.getStory(storyId);
        if (story) {
          setConfig(story.config);
        }
      } catch (error) {
        console.error('Failed to load story:', error);
        alert('Failed to load story');
      } finally {
        setLoading(false);
      }
    };
    loadStory();
  }, [storyId]);

  const selectedElement = config.elements.find((el) => el.id === selectedElementId) || null;
  const editingElement = editingElementId
    ? config.elements.find((el) => el.id === editingElementId) || null
    : null;

  const handleAddText = () => {
    const newElement: StoryElement = {
      id: `text-${Date.now()}`,
      type: 'text',
      content: 'Tap to edit',
      position: { x: 50, y: 50 },
      style: {
        fontSize: 24,
        fontFamily: 'Inter',
        color: '#000000',
        textAlign: 'left',
      },
      zIndex: config.elements.length,
    };
    setConfig({
      ...config,
      elements: [...config.elements, newElement],
    });
    setSelectedElementId(newElement.id);
    setEditingElementId(newElement.id);
  };

  const handleAddEmoji = (emojiData: EmojiClickData) => {
    const newElement: StoryElement = {
      id: `emoji-${Date.now()}`,
      type: 'emoji',
      content: emojiData.emoji,
      position: { x: 50, y: 50 },
      style: {
        fontSize: 48,
        scale: 1,
      },
      zIndex: config.elements.length,
    };
    setConfig({
      ...config,
      elements: [...config.elements, newElement],
    });
    setSelectedElementId(newElement.id);
    setShowEmojiPicker(false);
  };

  const handleUpdateElement = (updates: Partial<StoryElement>) => {
    setConfig({
      ...config,
      elements: config.elements.map((el) =>
        el.id === selectedElementId ? { ...el, ...updates } : el
      ),
    });
  };

  const handleElementUpdate = (id: string, content: string) => {
    setConfig({
      ...config,
      elements: config.elements.map((el) => (el.id === id ? { ...el, content } : el)),
    });
  };

  const handleElementMove = (id: string, position: { x: number; y: number }) => {
    setConfig({
      ...config,
      elements: config.elements.map((el) => (el.id === id ? { ...el, position } : el)),
    });
  };

  const handleDeleteElement = () => {
    if (selectedElementId) {
      setConfig({
        ...config,
        elements: config.elements.filter((el) => el.id !== selectedElementId),
      });
      setSelectedElementId(null);
      setEditingElementId(null);
    }
  };

  const handleEditText = (id: string) => {
    setEditingElementId(id);
    setSelectedElementId(id);
  };

  const handleTextEditorUpdate = (content: string) => {
    if (editingElementId) {
      handleElementUpdate(editingElementId, content);
    }
  };

  const handleTextEditorStyleUpdate = (style: StoryElement['style']) => {
    if (editingElementId) {
      handleUpdateElement({ style });
    }
  };

  const handleDownload = async () => {
    if (!canvasRef.current) return;

    try {
      const canvas = await html2canvas(canvasRef.current, {
        scale: 3,
        backgroundColor: null,
        useCORS: true,
      });

      const link = document.createElement('a');
      link.download = `storysnap-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Failed to export image:', error);
      alert('Failed to export image. Please try again.');
    }
  };

  const handleSave = () => {
    setSaving(true);
    try {
      if (storyId) {
        storage.updateStory(storyId, { config });
        alert('Story updated successfully!');
      } else {
        storage.saveStory({ config });
        alert('Story saved successfully!');
      }
    } catch (error) {
      console.error('Failed to save story:', error);
      alert('Failed to save story. Please try again.');
    } finally {
      setSaving(false);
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
      {/* Header - Mobile Optimized */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg sm:text-2xl font-bold text-gray-800 truncate">
              StorySnap {storyId && <span className="text-sm font-normal">(Editing)</span>}
            </h1>
            <button
              onClick={() => navigate('/stories')}
              className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base text-gray-700 hover:text-primary-600 transition"
            >
              Stories
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-2 sm:p-4">
        {/* Mobile: Stack vertically, Desktop: Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-3 sm:gap-4">
          {/* Left Panel - Tools (Mobile: Full width, Desktop: 3 cols) */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4 order-2 lg:order-1">
            <TextToolPanel
              selectedElement={selectedElement}
              onUpdateElement={handleUpdateElement}
              onAddText={handleAddText}
              onEditText={handleEditText}
            />

            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Emoji & Stickers</h3>
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition text-sm sm:text-base"
              >
                Add Emoji
              </button>
              {showEmojiPicker && (
                <div className="mt-4 max-h-64 sm:max-h-96 overflow-y-auto">
                  <EmojiPicker onEmojiClick={handleAddEmoji} />
                </div>
              )}
            </div>

            {selectedElement && (
              <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
                <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Element Controls</h3>
                {selectedElement.type === 'emoji' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                    <input
                      type="range"
                      min="0.5"
                      max="3"
                      step="0.1"
                      value={selectedElement.style?.scale || 1}
                      onChange={(e) =>
                        handleUpdateElement({
                          style: { ...selectedElement.style, scale: parseFloat(e.target.value) },
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 text-center mt-1">
                      {((selectedElement.style?.scale || 1) * 100).toFixed(0)}%
                    </div>
                  </div>
                )}
                {selectedElement.type === 'text' && (
                  <button
                    onClick={() => handleEditText(selectedElement.id)}
                    className="w-full mb-3 px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition text-sm sm:text-base"
                  >
                    Edit Text
                  </button>
                )}
                <button
                  onClick={handleDeleteElement}
                  className="w-full px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition text-sm sm:text-base"
                >
                  Delete Element
                </button>
              </div>
            )}

            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm space-y-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full px-4 py-2.5 sm:py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 text-sm sm:text-base"
              >
                {saving ? 'Saving...' : 'Save Story'}
              </button>
              <button
                onClick={handleDownload}
                className="w-full px-4 py-2.5 sm:py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition text-sm sm:text-base"
              >
                Download Image
              </button>
            </div>
          </div>

          {/* Center - Canvas (Mobile: Full width, Desktop: 6 cols) */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <Canvas
              background={config.background}
              elements={config.elements}
              selectedElementId={selectedElementId}
              onElementClick={setSelectedElementId}
              onElementMove={handleElementMove}
              onElementUpdate={handleElementUpdate}
              onElementEdit={handleEditText}
              canvasRef={canvasRef}
            />
          </div>

          {/* Right Panel - Backgrounds (Mobile: Full width, Desktop: 3 cols) */}
          <div className="lg:col-span-3 order-3">
            <BackgroundPanel
              backgrounds={backgrounds}
              selectedBackground={config.background}
              onSelectBackground={(bg) => setConfig({ ...config, background: bg })}
            />
          </div>
        </div>
      </div>

      {/* Text Editor Modal */}
      {editingElement && editingElement.type === 'text' && (
        <TextEditor
          element={editingElement}
          onUpdate={handleTextEditorUpdate}
          onClose={() => setEditingElementId(null)}
          onStyleUpdate={handleTextEditorStyleUpdate}
        />
      )}
    </div>
  );
};
