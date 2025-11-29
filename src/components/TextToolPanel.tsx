import type { StoryElement } from '../lib/types';

interface TextToolPanelProps {
  selectedElement: StoryElement | null;
  onUpdateElement: (updates: Partial<StoryElement>) => void;
  onAddText: () => void;
  onEditText?: (id: string) => void;
}

export const TextToolPanel = ({
  selectedElement,
  onUpdateElement,
  onAddText,
  onEditText,
}: TextToolPanelProps) => {
  if (selectedElement?.type === 'text') {
    return (
      <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm space-y-3 sm:space-y-4">
        <h3 className="text-base sm:text-lg font-semibold">Text Properties</h3>
        
        {onEditText && (
          <button
            onClick={() => onEditText(selectedElement.id)}
            className="w-full px-4 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition text-sm sm:text-base"
          >
            ✏️ Edit Text
          </button>
        )}

        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
            Font Size: {selectedElement.style?.fontSize || 24}px
          </label>
          <input
            type="range"
            min="12"
            max="120"
            value={selectedElement.style?.fontSize || 24}
            onChange={(e) =>
              onUpdateElement({
                style: { ...selectedElement.style, fontSize: parseInt(e.target.value) },
              })
            }
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Color</label>
          <input
            type="color"
            value={selectedElement.style?.color || '#000000'}
            onChange={(e) =>
              onUpdateElement({
                style: { ...selectedElement.style, color: e.target.value },
              })
            }
            className="w-full h-10 sm:h-12 rounded-lg border border-gray-300 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() =>
              onUpdateElement({
                style: {
                  ...selectedElement.style,
                  fontWeight: selectedElement.style?.fontWeight === 'bold' ? 'normal' : 'bold',
                },
              })
            }
            className={`px-3 py-2 rounded-lg border text-sm sm:text-base transition ${
              selectedElement.style?.fontWeight === 'bold'
                ? 'bg-primary-100 border-primary-500 text-primary-700'
                : 'bg-gray-50 border-gray-300'
            }`}
          >
            <strong>B</strong>
          </button>
          <button
            onClick={() =>
              onUpdateElement({
                style: {
                  ...selectedElement.style,
                  fontStyle: selectedElement.style?.fontStyle === 'italic' ? 'normal' : 'italic',
                },
              })
            }
            className={`px-3 py-2 rounded-lg border text-sm sm:text-base transition ${
              selectedElement.style?.fontStyle === 'italic'
                ? 'bg-primary-100 border-primary-500 text-primary-700'
                : 'bg-gray-50 border-gray-300'
            }`}
          >
            <em>I</em>
          </button>
          <button
            onClick={() =>
              onUpdateElement({
                style: {
                  ...selectedElement.style,
                  textDecoration:
                    selectedElement.style?.textDecoration === 'underline' ? 'none' : 'underline',
                },
              })
            }
            className={`px-3 py-2 rounded-lg border text-sm sm:text-base transition ${
              selectedElement.style?.textDecoration === 'underline'
                ? 'bg-primary-100 border-primary-500 text-primary-700'
                : 'bg-gray-50 border-gray-300'
            }`}
          >
            <u>U</u>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
      <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Text Tools</h3>
      <button
        onClick={onAddText}
        className="w-full px-4 py-2.5 sm:py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition text-sm sm:text-base"
      >
        ➕ Add Text
      </button>
    </div>
  );
};
