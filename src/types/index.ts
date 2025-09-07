export interface Book {
  id: number;
  title: string;
  author: string;
  coverUrl?: string;
}

export interface Recommendation {
  id: number;
  title: string;
  author: string;
  coverUrl?: string;
  predictedScore: number;
}