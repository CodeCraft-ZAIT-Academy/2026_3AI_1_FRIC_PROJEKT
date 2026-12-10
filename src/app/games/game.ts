// @req P2 – vlastný typ Game
export interface Game {
  id: number;
  title: string;
  description: string;
  genre: string;
  releaseYear: number;
  developer: string;
  platforms: string[];
  rating: number;
  image: string;
}
