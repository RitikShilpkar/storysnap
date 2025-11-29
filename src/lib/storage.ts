import type { StoryConfig, Story, Background } from './types';

const STORIES_KEY = 'storysnap_stories';
const STORY_ID_COUNTER = 'storysnap_id_counter';

// Backgrounds - static data
export const STATIC_BACKGROUNDS: Background[] = [
  {
    id: '1',
    label: 'Purple Dream',
    type: 'gradient',
    data: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    category: 'gradient',
  },
  {
    id: '2',
    label: 'Ocean Blue',
    type: 'gradient',
    data: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    category: 'gradient',
  },
  {
    id: '3',
    label: 'Pink Dreams',
    type: 'gradient',
    data: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    category: 'gradient',
  },
  {
    id: '4',
    label: 'Purple Haze',
    type: 'gradient',
    data: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    category: 'gradient',
  },
  {
    id: '5',
    label: 'Golden Hour',
    type: 'gradient',
    data: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    category: 'gradient',
  },
  {
    id: '6',
    label: 'Mint Fresh',
    type: 'gradient',
    data: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
    category: 'gradient',
  },
  {
    id: '7',
    label: 'Lavender',
    type: 'gradient',
    data: 'linear-gradient(135deg, #a8caba 0%, #5d4e75 100%)',
    category: 'gradient',
  },
  {
    id: '8',
    label: 'Coral Reef',
    type: 'gradient',
    data: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    category: 'gradient',
  },
  {
    id: '9',
    label: 'Sky Blue',
    type: 'gradient',
    data: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    category: 'gradient',
  },
  {
    id: '10',
    label: 'Peach',
    type: 'gradient',
    data: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    category: 'gradient',
  },
  {
    id: '11',
    label: 'Deep Purple',
    type: 'gradient',
    data: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    category: 'gradient',
  },
  {
    id: '12',
    label: 'Emerald',
    type: 'gradient',
    data: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    category: 'gradient',
  },
];

class StorageService {
  private getNextId(): string {
    const counter = parseInt(localStorage.getItem(STORY_ID_COUNTER) || '0', 10) + 1;
    localStorage.setItem(STORY_ID_COUNTER, counter.toString());
    return counter.toString();
  }

  getStories(): Story[] {
    try {
      const data = localStorage.getItem(STORIES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  getStory(id: string): Story | null {
    const stories = this.getStories();
    return stories.find((s) => s.id === id) || null;
  }

  saveStory(story: { title?: string; config: StoryConfig }): Story {
    const stories = this.getStories();
    const newStory: Story = {
      id: this.getNextId(),
      title: story.title,
      config: story.config,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    stories.push(newStory);
    localStorage.setItem(STORIES_KEY, JSON.stringify(stories));
    return newStory;
  }

  updateStory(id: string, updates: Partial<{ title?: string; config: StoryConfig }>): Story | null {
    const stories = this.getStories();
    const index = stories.findIndex((s) => s.id === id);
    if (index === -1) return null;

    stories[index] = {
      ...stories[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORIES_KEY, JSON.stringify(stories));
    return stories[index];
  }

  deleteStory(id: string): boolean {
    const stories = this.getStories();
    const filtered = stories.filter((s) => s.id !== id);
    if (filtered.length === stories.length) return false;
    localStorage.setItem(STORIES_KEY, JSON.stringify(filtered));
    return true;
  }

  getBackgrounds(): Background[] {
    return STATIC_BACKGROUNDS;
  }
}

export const storage = new StorageService();

