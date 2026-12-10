// @req P2 – vlastný typ GameStatus
export type GameStatus = 'playing' | 'completed' | 'paused';

// @req P2 – vlastný typ UserGame
// @req V3 – prepojenie na entitu Game cez gameId
export interface UserGame {
  id: number;
  gameId: number;
  status: GameStatus;
  personalRating: number;
  hoursPlayed: number;
  addedAt: string;
}
