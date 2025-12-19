'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useEventStore } from '@/stores/eventStore';
import { useToast } from '@/hooks/useToast';
import { Plus, Trash2, Edit2, Check, X, Users, Star } from 'lucide-react';

export function PlayerManagement() {
  const [newPlayerName, setNewPlayerName] = useState('');
  const [editingPlayer, setEditingPlayer] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  
  const { showSuccess, showWarning } = useToast();
  
  const {
    getCurrentEvent,
    addPlayer,
    removePlayer,
    updatePlayer,
    togglePlayerCaptain,
  } = useEventStore();

  const currentEvent = getCurrentEvent();
  
  if (!currentEvent) return null;

  const handleAddPlayer = () => {
    if (newPlayerName.trim()) {
      addPlayer(newPlayerName.trim());
      showSuccess(`¡Jugador "${newPlayerName.trim()}" agregado exitosamente!`, { icon: '👤' });
      setNewPlayerName('');
    }
  };

  const startEdit = (playerId: string, currentName: string) => {
    setEditingPlayer(playerId);
    setEditName(currentName);
  };

  const saveEdit = () => {
    if (editingPlayer && editName.trim()) {
      updatePlayer(editingPlayer, editName.trim());
      showSuccess('¡Nombre actualizado correctamente!', { icon: '✏️' });
    }
    setEditingPlayer(null);
    setEditName('');
  };

  const cancelEdit = () => {
    setEditingPlayer(null);
    setEditName('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-white to-green-50 rounded-xl shadow-2xl p-6 border border-green-100"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="p-2 bg-green-500 rounded-lg"
        >
          <Users className="text-white" size={24} />
        </motion.div>
        <h2 className="text-2xl font-bold text-green-700">
          Gestión de Jugadores
        </h2>
      </div>
      
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            placeholder="Nombre del jugador"
            className="flex-1 px-4 py-3 border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80 backdrop-blur-sm text-gray-800 font-semibold"
            onKeyPress={(e) => e.key === 'Enter' && handleAddPlayer()}
          />
          <motion.button
            onClick={handleAddPlayer}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-500 text-white px-6 py-2 rounded-xl hover:bg-green-600 flex items-center gap-2 shadow-lg transition-all duration-300"
          >
            <Plus size={20} />
            Agregar
          </motion.button>
        </div>
      </div>

      <div className="space-y-3">
        {currentEvent.players.map((player, index) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className="flex items-center justify-between p-4 bg-gradient-to-r from-white/80 to-green-50/80 backdrop-blur-sm rounded-xl border border-green-200 shadow-md"
          >
            {editingPlayer === player.id ? (
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 px-3 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/90 text-gray-800 font-semibold"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') saveEdit();
                    if (e.key === 'Escape') cancelEdit();
                  }}
                  autoFocus
                />
                <motion.button
                  onClick={saveEdit}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-green-600 hover:text-green-800 hover:bg-green-100 rounded-lg transition-colors"
                >
                  <Check size={18} />
                </motion.button>
                <motion.button
                  onClick={cancelEdit}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <X size={18} />
                </motion.button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-gray-800 font-medium">{player.name}</span>
                  {player.isCaptain && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      className="text-yellow-500"
                    >
                      <Star size={18} fill="currentColor" />
                    </motion.div>
                  )}
                </div>
                <div className="flex gap-2">
                  <motion.button
                    onClick={() => {
                      togglePlayerCaptain(player.id);
                      showSuccess(
                        player.isCaptain 
                          ? `${player.name} ya no es capitán` 
                          : `${player.name} es ahora capitán`, 
                        { icon: player.isCaptain ? '👤' : '⭐' }
                      );
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-2 rounded-lg transition-colors ${
                      player.isCaptain 
                        ? 'text-yellow-600 hover:text-yellow-800 hover:bg-yellow-100' 
                        : 'text-gray-400 hover:text-yellow-600 hover:bg-yellow-50'
                    }`}
                    title={player.isCaptain ? "Remover capitanía" : "Hacer capitán"}
                  >
                    <Star size={18} fill={player.isCaptain ? "currentColor" : "none"} />
                  </motion.button>
                  <motion.button
                    onClick={() => startEdit(player.id, player.name)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Edit2 size={18} />
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      removePlayer(player.id);
                      showWarning(`Jugador "${player.name}" eliminado`, { icon: '🗑️' });
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        ))}
        
        {currentEvent.players.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <Users size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-700">
              No hay jugadores agregados. ¡Agrega algunos jugadores para comenzar!
            </p>
          </motion.div>
        )}
      </div>

      {currentEvent.players.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-700">
              <Users size={20} />
              <span className="font-semibold">
                Total: {currentEvent.players.length} jugador{currentEvent.players.length !== 1 ? 'es' : ''}
              </span>
            </div>
            <div className="flex items-center gap-2 text-yellow-700">
              <Star size={18} fill="currentColor" />
              <span className="font-semibold">
                {currentEvent.players.filter(p => p.isCaptain).length} capitán{currentEvent.players.filter(p => p.isCaptain).length !== 1 ? 'es' : ''}
              </span>
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            💡 Los capitanes se distribuyen automáticamente entre equipos en el sorteo
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}