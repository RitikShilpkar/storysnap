export type StoryElement = {
  id: string;
  type: 'text' | 'emoji' | 'sticker';
  content: string;
  position: { x: number; y: number };
  style?: {
    fontSize?: number;
    fontFamily?: string;
    color?: string;
    fontWeight?: string;
    fontStyle?: string;
    textDecoration?: string;
    textAlign?: 'left' | 'center' | 'right';
    textShadow?: string;
    scale?: number;
  };
  zIndex?: number;
};

export type StoryConfig = {
  canvasSize: {
    width: number;
    height: number;
    preset?: 'story' | 'post' | 'square';
  };
  background: {
    type: 'gradient' | 'image' | 'pattern';
    data: string;
  };
  elements: StoryElement[];
};

export type Story = {
  id: string;
  title?: string;
  config: StoryConfig;
  createdAt: string;
  updatedAt: string;
};

export type Background = {
  id: string;
  label: string;
  type: 'gradient' | 'image' | 'pattern';
  data: string;
  thumbnailUrl?: string;
  category?: string;
};

