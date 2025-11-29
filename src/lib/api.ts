const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export type LoginCredentials = {
  email: string;
  password: string;
};

export type User = {
  id: string;
  email: string;
  role: string;
};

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
  _id: string;
  userId: string;
  title?: string;
  config: StoryConfig;
  thumbnailUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type Background = {
  _id: string;
  label: string;
  type: 'gradient' | 'image' | 'pattern';
  data: string;
  thumbnailUrl?: string;
  category?: string;
};

class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  async login(credentials: LoginCredentials): Promise<{ user: User; message: string }> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async logout(): Promise<{ message: string }> {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  async refresh(): Promise<{ user: User; message: string }> {
    return this.request('/auth/refresh', {
      method: 'POST',
    });
  }

  async getStories(): Promise<Story[]> {
    return this.request('/stories');
  }

  async getStory(id: string): Promise<Story> {
    return this.request(`/stories/${id}`);
  }

  async createStory(story: { title?: string; config: StoryConfig }): Promise<Story> {
    return this.request('/stories', {
      method: 'POST',
      body: JSON.stringify(story),
    });
  }

  async updateStory(id: string, story: Partial<{ title?: string; config: StoryConfig }>): Promise<Story> {
    return this.request(`/stories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(story),
    });
  }

  async deleteStory(id: string): Promise<{ message: string }> {
    return this.request(`/stories/${id}`, {
      method: 'DELETE',
    });
  }

  async getBackgrounds(): Promise<Background[]> {
    return this.request('/backgrounds');
  }
}

export const api = new ApiClient();

