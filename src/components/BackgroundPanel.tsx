import type { Background } from '../lib/types';

interface BackgroundPanelProps {
  backgrounds: Background[];
  selectedBackground: { type: 'gradient' | 'image' | 'pattern'; data: string };
  onSelectBackground: (background: { type: 'gradient' | 'image' | 'pattern'; data: string }) => void;
}

export const BackgroundPanel = ({
  backgrounds,
  selectedBackground,
  onSelectBackground,
}: BackgroundPanelProps) => {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
      <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Backgrounds</h3>
      <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-3 max-h-64 sm:max-h-96 overflow-y-auto">
        {backgrounds.map((bg) => (
          <button
            key={bg.id}
            onClick={() => onSelectBackground({ type: bg.type, data: bg.data })}
            className={`aspect-square rounded-lg overflow-hidden border-2 transition ${
              selectedBackground.data === bg.data
                ? 'border-primary-500 ring-2 ring-primary-200'
                : 'border-gray-200 hover:border-gray-300 active:border-primary-300'
            }`}
            style={
              bg.type === 'gradient' || bg.type === 'pattern'
                ? { background: bg.data }
                : { backgroundImage: `url(${bg.data})`, backgroundSize: 'cover' }
            }
            title={bg.label}
            aria-label={bg.label}
          />
        ))}
      </div>
    </div>
  );
};
