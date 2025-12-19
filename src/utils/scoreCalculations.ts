import { TeamScore, Team, Game } from '@/types';

export const calculateTeamScores = (teams: Team[], games: Game[]): TeamScore[] => {
  return teams.map(team => {
    let totalScore = 0;
    let gamesPlayed = 0;

    games.forEach(game => {
      if (game.scores[team.id] !== undefined) {
        totalScore += game.scores[team.id];
        gamesPlayed++;
      }
    });

    return {
      teamId: team.id,
      teamName: team.name,
      totalScore,
      gamesPlayed,
    };
  }).sort((a, b) => b.totalScore - a.totalScore);
};

export const getMaxTeams = (playerCount: number): number => {
  if (playerCount < 2) return 0;
  return Math.floor(playerCount / 2);
};