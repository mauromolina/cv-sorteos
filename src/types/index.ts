export interface Player {
  id: string;
  name: string;
  isCaptain?: boolean;
  level?: 1 | 2 | 3; // 1: Alto, 2: Medio, 3: Bajo
}

export interface Team {
  id: string;
  name: string;
  players: Player[];
  color: string;
}

export interface Game {
  id: string;
  name: string;
  scores: Record<string, number>; // teamId -> score
}

export interface Event {
  id: string;
  name: string;
  teams: Team[];
  players: Player[];
  games: Game[];
  createdAt: Date;
}

export interface TeamScore {
  teamId: string;
  teamName: string;
  totalScore: number;
  gamesPlayed: number;
}