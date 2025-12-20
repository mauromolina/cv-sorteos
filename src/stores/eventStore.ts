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
  updatePlayerLevel: (playerId: string, level: 1 | 2 | 3) => void;
  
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
  '#ec4899', // pink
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
          level: 2, // Por defecto nivel medio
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

      updatePlayerLevel: (playerId: string, level: 1 | 2 | 3) => {
        const currentEvent = get().getCurrentEvent();
        if (!currentEvent) return;

        set(state => ({
          events: state.events.map(event =>
            event.id === currentEvent.id
              ? {
                  ...event,
                  players: event.players.map(p =>
                    p.id === playerId ? { ...p, level } : p
                  ),
                  teams: event.teams.map(team => ({
                    ...team,
                    players: team.players.map(p =>
                      p.id === playerId ? { ...p, level } : p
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

        const totalPlayers = currentEvent.players.length;
        
        // Calcular distribución ideal de jugadores por equipo
        const playersPerTeam = Math.floor(totalPlayers / numberOfTeams);
        const extraPlayers = totalPlayers % numberOfTeams;
        
        // Crear array con la cantidad exacta que debe tener cada equipo
        const teamSizes: number[] = [];
        for (let i = 0; i < numberOfTeams; i++) {
          teamSizes.push(playersPerTeam + (i < extraPlayers ? 1 : 0));
        }

        // Separar capitanes y jugadores regulares
        const captains = currentEvent.players.filter(p => p.isCaptain);
        const regularPlayers = currentEvent.players.filter(p => !p.isCaptain);

        // Separar jugadores regulares por nivel y mezclar
        const level1Players = [...regularPlayers.filter(p => p.level === 1)].sort(() => Math.random() - 0.5);
        const level2Players = [...regularPlayers.filter(p => p.level === 2 || !p.level)].sort(() => Math.random() - 0.5);
        const level3Players = [...regularPlayers.filter(p => p.level === 3)].sort(() => Math.random() - 0.5);
        
        // Mezclar capitanes
        const shuffledCaptains = [...captains].sort(() => Math.random() - 0.5);

        // Crear equipos
        const teams: Team[] = [];
        for (let i = 0; i < numberOfTeams; i++) {
          teams.push({
            id: crypto.randomUUID(),
            name: `Equipo ${['Rojo', 'Azul', 'Verde', 'Amarillo', 'Rosa', 'Naranja', 'Cian', 'Lima'][i] || `${i + 1}`}`,
            players: [],
            color: teamColors[i % teamColors.length],
          });
        }

        // PASO 1: Distribuir capitanes primero (uno por equipo si hay suficientes)
        shuffledCaptains.forEach((captain, index) => {
          if (index < numberOfTeams) {
            teams[index].players.push(captain);
          } else {
            // Si hay más capitanes que equipos, distribuir en round-robin
            teams[index % numberOfTeams].players.push(captain);
          }
        });

        // PASO 2: Crear cola unificada de jugadores regulares intercalando niveles
        const allRegularPlayers: Player[] = [];
        const maxLevelLength = Math.max(level1Players.length, level2Players.length, level3Players.length);
        
        for (let i = 0; i < maxLevelLength; i++) {
          if (i < level1Players.length) allRegularPlayers.push(level1Players[i]);
          if (i < level2Players.length) allRegularPlayers.push(level2Players[i]);
          if (i < level3Players.length) allRegularPlayers.push(level3Players[i]);
        }

        // PASO 3: Distribuir jugadores regulares respetando las cantidades exactas
        let playerIndex = 0;
        
        for (let teamIdx = 0; teamIdx < numberOfTeams; teamIdx++) {
          const targetSize = teamSizes[teamIdx];
          const currentSize = teams[teamIdx].players.length;
          const playersNeeded = targetSize - currentSize;
          
          // Agregar los jugadores que faltan para completar el equipo
          for (let j = 0; j < playersNeeded && playerIndex < allRegularPlayers.length; j++) {
            teams[teamIdx].players.push(allRegularPlayers[playerIndex]);
            playerIndex++;
          }
        }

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
          level: 2, // Por defecto nivel medio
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