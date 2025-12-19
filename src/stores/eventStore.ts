import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Event, Player, Team, Game } from '@/types';

interface EventStore {
  events: Event[];
  currentEventId: string | null;
  
  // Event management
  createEvent: (name: string) => void;
  setCurrentEvent: (eventId: string) => void;
  getCurrentEvent: () => Event | null;
  updateEventName: (eventId: string, name: string) => void;
  
  // Player management
  addPlayer: (name: string) => void;
  removePlayer: (playerId: string) => void;
  updatePlayer: (playerId: string, name: string) => void;
  togglePlayerCaptain: (playerId: string) => void;
  
  // Team management
  generateTeams: (numberOfTeams: number) => void;
  movePlayerToTeam: (playerId: string, targetTeamId: string) => void;
  updateTeamName: (teamId: string, name: string) => void;
  addPlayerToTeam: (playerName: string, teamId: string) => void;
  clearTeams: () => void;
  
  // Game management
  addGame: (name: string) => void;
  updateGameScore: (gameId: string, teamId: string, score: number) => void;
  removeGame: (gameId: string) => void;
  
  // Event management
  resetEventProgress: () => void;
}

const teamColors = [
  '#ef4444', // red
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // yellow
  '#8b5cf6', // purple
  '#f97316', // orange
  '#06b6d4', // cyan
  '#84cc16', // lime
];

export const useEventStore = create<EventStore>()(
  persist(
    (set, get) => ({
      events: [],
      currentEventId: null,

      createEvent: (name: string) => {
        const newEvent: Event = {
          id: crypto.randomUUID(),
          name,
          teams: [],
          players: [],
          games: [],
          createdAt: new Date(),
        };
        
        set(state => ({
          events: [...state.events, newEvent],
          currentEventId: newEvent.id,
        }));
      },

      setCurrentEvent: (eventId: string) => {
        set({ currentEventId: eventId });
      },

      getCurrentEvent: () => {
        const { events, currentEventId } = get();
        return events.find(event => event.id === currentEventId) || null;
      },

      updateEventName: (eventId: string, name: string) => {
        if (!name.trim()) return;
        
        set(state => ({
          events: state.events.map(event =>
            event.id === eventId
              ? { ...event, name: name.trim() }
              : event
          ),
        }));
      },

      addPlayer: (name: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        const newPlayer: Player = {
          id: crypto.randomUUID(),
          name,
        };

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? { ...event, players: [...event.players, newPlayer] }
              : event
          ),
        }));
      },

      removePlayer: (playerId: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  players: event.players.filter(p => p.id !== playerId),
                  teams: event.teams.map(team => ({
                    ...team,
                    players: team.players.filter(p => p.id !== playerId),
                  })),
                }
              : event
          ),
        }));
      },

      updatePlayer: (playerId: string, name: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  players: event.players.map(p =>
                    p.id === playerId ? { ...p, name } : p
                  ),
                  teams: event.teams.map(team => ({
                    ...team,
                    players: team.players.map(p =>
                      p.id === playerId ? { ...p, name } : p
                    ),
                  })),
                }
              : event
          ),
        }));
      },

      togglePlayerCaptain: (playerId: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  players: event.players.map(p =>
                    p.id === playerId ? { ...p, isCaptain: !p.isCaptain } : p
                  ),
                  teams: event.teams.map(team => ({
                    ...team,
                    players: team.players.map(p =>
                      p.id === playerId ? { ...p, isCaptain: !p.isCaptain } : p
                    ),
                  })),
                }
              : event
          ),
        }));
      },

      generateTeams: (numberOfTeams: number) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent || currentEvent.players.length === 0) return;

        // Separar capitanes y jugadores regulares
        const captains = currentEvent.players.filter(p => p.isCaptain);
        const regularPlayers = currentEvent.players.filter(p => !p.isCaptain);

        // Mezclar ambos grupos
        const shuffledCaptains = [...captains].sort(() => Math.random() - 0.5);
        const shuffledRegularPlayers = [...regularPlayers].sort(() => Math.random() - 0.5);

        const teams: Team[] = [];

        // Crear equipos
        for (let i = 0; i < numberOfTeams; i++) {
          teams.push({
            id: crypto.randomUUID(),
            name: `Equipo ${['Rojo', 'Azul', 'Verde', 'Amarillo', 'Rosa', 'Naranja', 'Cian', 'Lima'][i] || `${i + 1}`}`,
            players: [],
            color: teamColors[i % teamColors.length],
          });
        }

        // Distribuir capitanes primero (uno por equipo)
        shuffledCaptains.forEach((captain, index) => {
          const teamIndex = index % numberOfTeams;
          teams[teamIndex].players.push(captain);
        });

        // Distribuir jugadores regulares
        shuffledRegularPlayers.forEach((player, index) => {
          const teamIndex = index % numberOfTeams;
          teams[teamIndex].players.push(player);
        });

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? { ...event, teams }
              : event
          ),
        }));
      },

      movePlayerToTeam: (playerId: string, targetTeamId: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        const player = currentEvent.teams
          .flatMap(team => team.players)
          .find(p => p.id === playerId);
        
        if (!player) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  teams: event.teams.map(team => ({
                    ...team,
                    players: team.id === targetTeamId
                      ? [...team.players.filter(p => p.id !== playerId), player]
                      : team.players.filter(p => p.id !== playerId),
                  })),
                }
              : event
          ),
        }));
      },

      updateTeamName: (teamId: string, name: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  teams: event.teams.map(team =>
                    team.id === teamId ? { ...team, name } : team
                  ),
                }
              : event
          ),
        }));
      },

      addGame: (name: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        const newGame: Game = {
          id: crypto.randomUUID(),
          name,
          scores: {},
        };

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? { ...event, games: [...event.games, newGame] }
              : event
          ),
        }));
      },

      updateGameScore: (gameId: string, teamId: string, score: number) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  games: event.games.map(game =>
                    game.id === gameId
                      ? { ...game, scores: { ...game.scores, [teamId]: score } }
                      : game
                  ),
                }
              : event
          ),
        }));
      },

      removeGame: (gameId: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? { ...event, games: event.games.filter(g => g.id !== gameId) }
              : event
          ),
        }));
      },

      addPlayerToTeam: (playerName: string, teamId: string) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent || !playerName.trim()) return;

        const newPlayer: Player = {
          id: crypto.randomUUID(),
          name: playerName.trim(),
        };

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  players: [...event.players, newPlayer],
                  teams: event.teams.map(team =>
                    team.id === teamId
                      ? { ...team, players: [...team.players, newPlayer] }
                      : team
                  ),
                }
              : event
          ),
        }));
      },

      clearTeams: () => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? { ...event, teams: [] }
              : event
          ),
        }));
      },

      resetEventProgress: () => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? { 
                  ...event, 
                  teams: [],
                  games: [],
                  players: []
                }
              : event
          ),
        }));
      },

    }),
    {
      name: 'event-store',
    }
  )
);