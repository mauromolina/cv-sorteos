'use client';

import { useConfigStore } from '@/stores/configStore';
import { useEventStore } from '@/stores/eventStore';
import { Settings as SettingsIcon, Monitor, Maximize, Minimize, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export function Settings() {
  const { 
    isFullscreen, 
    toggleFullscreen
  } = useConfigStore();
  
  const { getCurrentEvent, resetEventProgress } = useEventStore();

  const currentEvent = getCurrentEvent();

  const handleFullscreenToggle = () => {
    toggleFullscreen();
    toast.success(
      isFullscreen ? 'Saliste del modo pantalla completa' : 'Entraste en modo pantalla completa',
      {
        icon: isFullscreen ? '📱' : '🖥️',
        style: {
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
        },
      }
    );
  };

  const handleResetProgress = () => {
    if (!currentEvent) return;
    
    const confirmed = window.confirm(
      '¿Estás seguro que quieres resetear todo el progreso del evento? Esto eliminará todos los jugadores, equipos y juegos. Esta acción no se puede deshacer.'
    );
    
    if (confirmed) {
      resetEventProgress();
      toast.success('Progreso del evento reseteado correctamente', {
        icon: '🔄',
        style: {
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          color: '#fff',
        },
      });
    }
  };


  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-2xl p-6 border border-blue-100"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div 
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.3 }}
          className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg"
        >
          <SettingsIcon className="text-white" size={24} />
        </motion.div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Configuración
        </h2>
      </div>

      <div className="space-y-4">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 hover:shadow-md transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
              <Monitor className="text-white" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">Modo Pantalla Completa</h3>
              <p className="text-sm text-gray-600">
                {isFullscreen ? 'Actualmente en pantalla completa' : 'Expandir aplicación a pantalla completa'}
              </p>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleFullscreenToggle}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              isFullscreen 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600' 
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
            }`}
          >
            {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            {isFullscreen ? 'Salir' : 'Activar'}
          </motion.button>
        </motion.div>

        {currentEvent && (
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg">
                <RotateCcw className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Resetear Progreso</h3>
                <p className="text-sm text-gray-600">
                  Eliminar todos los jugadores, equipos y juegos del evento actual
                </p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleResetProgress}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600"
            >
              <RotateCcw size={16} />
              Resetear
            </motion.button>
          </motion.div>
        )}

      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">💡</span>
          <h4 className="font-semibold text-amber-800">Consejos</h4>
        </div>
        <ul className="text-sm text-amber-700 space-y-1">
          <li>• El modo pantalla completa es ideal para presentaciones</li>
          <li>• Presiona F11 para alternar pantalla completa rápidamente</li>
          <li>• El reseteo de progreso elimina solo jugadores, equipos y juegos</li>
          <li>• El nombre del evento se mantiene después del reseteo</li>
        </ul>
      </motion.div>
    </motion.div>
  );
}