import { useState, useEffect, useRef } from 'react';
import type { StoryElement } from '../lib/types';

interface TextEditorProps {
  element: StoryElement;
  onUpdate: (content: string) => void;
  onClose: () => void;
  onStyleUpdate: (style: StoryElement['style']) => void;
}

const FONTS = [
  'Inter',
  'Playfair Display',
  'Roboto',
  'Montserrat',
  'Poppins',
  'Lora',
  'Merriweather',
  'Open Sans',
  'Raleway',
  'Nunito',
];

export const TextEditor = ({ element, onUpdate, onClose, onStyleUpdate }: TextEditorProps) => {
  const [content, setContent] = useState(element.content || '');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setContent(element.content || '');
    if (textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(
        textareaRef.current.value.length,
        textareaRef.current.value.length
      );
    }
  }, [element.id]);

  const handleSave = () => {
    onUpdate(content);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.metaKey) {
      handleSave();
    }
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Edit Text</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Text Input Area */}
        <div className="flex-1 p-4 overflow-y-auto">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your text here..."
            className="w-full h-full min-h-[200px] p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none text-lg"
            style={{
              fontFamily: element.style?.fontFamily || 'Inter',
              fontSize: `${element.style?.fontSize || 24}px`,
              color: element.style?.color || '#000000',
              fontWeight: element.style?.fontWeight || 'normal',
              fontStyle: element.style?.fontStyle || 'normal',
              textDecoration: element.style?.textDecoration || 'none',
            }}
          />
        </div>

        {/* Style Controls */}
        <div className="p-4 border-t border-gray-200 space-y-4 max-h-[40vh] overflow-y-auto">
          {/* Font Family */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Font</label>
            <select
              value={element.style?.fontFamily || 'Inter'}
              onChange={(e) =>
                onStyleUpdate({ ...element.style, fontFamily: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {FONTS.map((font) => (
                <option key={font} value={font} style={{ fontFamily: font }}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          {/* Font Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Size: {element.style?.fontSize || 24}px
            </label>
            <input
              type="range"
              min="12"
              max="120"
              value={element.style?.fontSize || 24}
              onChange={(e) =>
                onStyleUpdate({ ...element.style, fontSize: parseInt(e.target.value) })
              }
              className="w-full"
            />
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={element.style?.color || '#000000'}
                onChange={(e) =>
                  onStyleUpdate({ ...element.style, color: e.target.value })
                }
                className="w-16 h-10 rounded-lg border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={element.style?.color || '#000000'}
                onChange={(e) =>
                  onStyleUpdate({ ...element.style, color: e.target.value })
                }
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* Text Style Buttons */}
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() =>
                onStyleUpdate({
                  ...element.style,
                  fontWeight: element.style?.fontWeight === 'bold' ? 'normal' : 'bold',
                })
              }
              className={`px-4 py-2 rounded-lg border transition ${
                element.style?.fontWeight === 'bold'
                  ? 'bg-primary-100 border-primary-500 text-primary-700'
                  : 'bg-gray-50 border-gray-300'
              }`}
            >
              <strong>B</strong>
            </button>
            <button
              onClick={() =>
                onStyleUpdate({
                  ...element.style,
                  fontStyle: element.style?.fontStyle === 'italic' ? 'normal' : 'italic',
                })
              }
              className={`px-4 py-2 rounded-lg border transition ${
                element.style?.fontStyle === 'italic'
                  ? 'bg-primary-100 border-primary-500 text-primary-700'
                  : 'bg-gray-50 border-gray-300'
              }`}
            >
              <em>I</em>
            </button>
            <button
              onClick={() =>
                onStyleUpdate({
                  ...element.style,
                  textDecoration:
                    element.style?.textDecoration === 'underline' ? 'none' : 'underline',
                })
              }
              className={`px-4 py-2 rounded-lg border transition ${
                element.style?.textDecoration === 'underline'
                  ? 'bg-primary-100 border-primary-500 text-primary-700'
                  : 'bg-gray-50 border-gray-300'
              }`}
            >
              <u>U</u>
            </button>
            <button
              onClick={() =>
                onStyleUpdate({
                  ...element.style,
                  textShadow:
                    element.style?.textShadow === 'none' || !element.style?.textShadow
                      ? '2px 2px 4px rgba(0,0,0,0.5)'
                      : 'none',
                })
              }
              className={`px-4 py-2 rounded-lg border transition ${
                element.style?.textShadow && element.style.textShadow !== 'none'
                  ? 'bg-primary-100 border-primary-500 text-primary-700'
                  : 'bg-gray-50 border-gray-300'
              }`}
            >
              S
            </button>
          </div>

          {/* Alignment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alignment</label>
            <div className="flex gap-2">
              {(['left', 'center', 'right'] as const).map((align) => (
                <button
                  key={align}
                  onClick={() => onStyleUpdate({ ...element.style, textAlign: align })}
                  className={`flex-1 px-4 py-2 rounded-lg border transition ${
                    element.style?.textAlign === align
                      ? 'bg-primary-100 border-primary-500 text-primary-700'
                      : 'bg-gray-50 border-gray-300'
                  }`}
                >
                  {align === 'left' ? '⬅' : align === 'center' ? '⬌' : '➡'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-200 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            Save (⌘+Enter)
          </button>
        </div>
      </div>
    </div>
  );
};

