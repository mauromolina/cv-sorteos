"use client";

import { useState } from "react";
import { useEventStore } from "@/stores/eventStore";
import {
  Plus,
  Calendar,
  Users,
  Trophy,
  Gamepad2,
  Edit2,
  Check,
  X,
} from "lucide-react";

export function EventManagement() {
  const [newEventName, setNewEventName] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<string | null>(null);
  const [editEventName, setEditEventName] = useState("");

  const {
    events,
    currentEventId,
    createEvent,
    setCurrentEvent,
    updateEventName,
  } = useEventStore();

  const handleCreateEvent = () => {
    if (newEventName.trim()) {
      createEvent(newEventName.trim());
      setNewEventName("");
      setShowCreateForm(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const startEditEvent = (eventId: string, currentName: string) => {
    setEditingEvent(eventId);
    setEditEventName(currentName);
  };

  const saveEditEvent = () => {
    if (editingEvent && editEventName.trim()) {
      updateEventName(editingEvent, editEventName.trim());
    }
    setEditingEvent(null);
    setEditEventName("");
  };

  const cancelEditEvent = () => {
    setEditingEvent(null);
    setEditEventName("");
  };

  return (
    <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl shadow-2xl p-6 border border-purple-100 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Calendar className="text-purple-500" />
          <span className="text-purple-700">Mis Eventos</span>
        </h2>

        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-purple-500 text-white px-6 py-3 rounded-xl hover:bg-purple-600 flex items-center gap-2 shadow-lg transition-all duration-300 hover:scale-105"
        >
          <Plus size={20} />
          Nuevo Evento
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-gray-900 mb-3">
            Crear Nuevo Evento
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={newEventName}
              onChange={(e) => setNewEventName(e.target.value)}
              placeholder="Nombre del evento"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"
              onKeyPress={(e) => e.key === "Enter" && handleCreateEvent()}
              autoFocus
            />
            <button
              onClick={handleCreateEvent}
              className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
            >
              Crear
            </button>
            <button
              onClick={() => {
                setShowCreateForm(false);
                setNewEventName("");
              }}
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {events.length === 0 ? (
        <div className="text-center py-12">
          <Calendar size={64} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No tenés eventos creados
          </h3>
          <p className="text-gray-600 mb-4">
            Crea tu primer evento para comenzar a organizar sorteos y
            competencias.
          </p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 inline-flex items-center gap-2"
          >
            <Plus size={20} />
            Crear mi primer evento
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => {
            const isActive = currentEventId === event.id;

            return (
              <div
                key={event.id}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  isActive
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
                onClick={() => setCurrentEvent(event.id)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        isActive ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    />
                    {editingEvent === event.id ? (
                      <div className="flex items-center gap-2 flex-1">
                        <input
                          type="text"
                          value={editEventName}
                          onChange={(e) => setEditEventName(e.target.value)}
                          className="flex-1 px-2 py-1 border border-blue-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800 font-semibold"
                          onKeyPress={(e) => {
                            if (e.key === "Enter") saveEditEvent();
                            if (e.key === "Escape") cancelEditEvent();
                          }}
                          autoFocus
                          onClick={(e) => e.stopPropagation()}
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            saveEditEvent();
                          }}
                          className="text-green-600 hover:text-green-800 p-1"
                        >
                          <Check size={16} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            cancelEditEvent();
                          }}
                          className="text-red-600 hover:text-red-800 p-1"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <h3 className="font-semibold text-lg text-gray-900 truncate">
                        {event.name}
                      </h3>
                    )}
                  </div>
                  {editingEvent !== event.id && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        startEditEvent(event.id, event.name);
                      }}
                      className="text-gray-500 hover:text-gray-700 p-1 rounded hover:bg-gray-100 transition-colors ml-2"
                      title="Editar nombre del evento"
                    >
                      <Edit2 size={16} />
                    </button>
                  )}
                </div>

                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>{event.players.length} jugadores</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Trophy size={16} />
                    <span>{event.teams.length} equipos</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Gamepad2 size={16} />
                    <span>{event.games.length} juegos</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{formatDate(event.createdAt)}</span>
                  </div>
                </div>

                {isActive && (
                  <div className="mt-3 text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full inline-block">
                    Evento Activo
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {events.length > 0 && (
        <div className="mt-6 text-sm text-gray-600 bg-gray-50 p-3 rounded-md">
          <p className="font-medium mb-1">💡 Consejos:</p>
          <ul className="space-y-1">
            <li>• Haz clic en cualquier evento para activarlo</li>
            <li>• Solo puedes trabajar con un evento a la vez</li>
            <li>• Todos los cambios se guardan automáticamente</li>
          </ul>
        </div>
      )}
    </div>
  );
}
