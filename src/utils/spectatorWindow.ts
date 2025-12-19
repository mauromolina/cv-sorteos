// Utility functions for opening spectator windows

export const openSpectatorWindow = (path: 'teams' | 'leaderboard') => {
  const baseUrl = window.location.origin;
  const spectatorUrl = `${baseUrl}/spectator/${path}`;
  
  const windowFeatures = [
    'width=1920',
    'height=1080', 
    'left=0',
    'top=0',
    'menubar=no',
    'toolbar=no',
    'location=no',
    'status=no',
    'scrollbars=no',
    'resizable=yes'
  ].join(',');

  const newWindow = window.open(
    spectatorUrl,
    `spectator-${path}`,
    windowFeatures
  );

  // Intentar poner la ventana en pantalla completa
  if (newWindow) {
    newWindow.focus();
    
    // Dar tiempo a que se cargue la ventana y luego intentar fullscreen
    setTimeout(() => {
      if (newWindow.document.documentElement.requestFullscreen) {
        newWindow.document.documentElement.requestFullscreen().catch(() => {
          console.log('No se pudo activar pantalla completa automáticamente');
        });
      }
    }, 1000);
  }

  return newWindow;
};

export const getSpectatorUrl = (path: 'teams' | 'leaderboard') => {
  const baseUrl = window.location.origin;
  return `${baseUrl}/spectator/${path}`;
};