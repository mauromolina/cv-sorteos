'use client';

import { useEffect, useState, useCallback } from 'react';
import { useEventStore } from '@/stores/eventStore';

export function useSpectatorSync() {
  const store = useEventStore();
  const [lastSync, setLastSync] = useState(Date.now());
  const [currentEvent, setCurrentEvent] = useState(store.getCurrentEvent());

  // Función para forzar la recarga del store
  const forceStoreReload = useCallback(() => {
    try {
      // Obtener datos frescos del localStorage
      const storedData = localStorage.getItem('event-store');
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        if (parsedData.state) {
          // Forzar actualización del store
          useEventStore.setState(parsedData.state);
          const freshEvent = useEventStore.getState().getCurrentEvent();
          setCurrentEvent(freshEvent);
          setLastSync(Date.now());
        }
      }
    } catch (error) {
      console.error('Error reloading store:', error);
    }
  }, []);

  // Listener para cambios de localStorage
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'event-store') {
        console.log('Storage changed, reloading...');
        setTimeout(forceStoreReload, 50);
      }
    };

    // Listener para eventos de focus (cuando vuelves a la ventana)
    const handleFocus = () => {
      console.log('Window focused, checking for updates...');
      forceStoreReload();
    };

    // Polling agresivo para backup
    const interval = setInterval(() => {
      forceStoreReload();
    }, 500);

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleFocus);
      clearInterval(interval);
    };
  }, [forceStoreReload]);

  // Verificar cambios en el store local
  useEffect(() => {
    const freshEvent = store.getCurrentEvent();
    if (JSON.stringify(freshEvent) !== JSON.stringify(currentEvent)) {
      setCurrentEvent(freshEvent);
    }
  }, [store.events, store.currentEventId, currentEvent, store]);

  return {
    currentEvent,
    lastSync,
    forceReload: forceStoreReload
  };
}