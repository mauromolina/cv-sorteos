import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ConfigStore {
  isFullscreen: boolean;
  theme: 'light' | 'dark';
  animationsEnabled: boolean;
  
  toggleFullscreen: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleAnimations: () => void;
  enterFullscreen: () => void;
  exitFullscreen: () => void;
}

export const useConfigStore = create<ConfigStore>()(
  persist(
    (set, get) => ({
      isFullscreen: false,
      theme: 'light',
      animationsEnabled: true,

      toggleFullscreen: () => {
        const { isFullscreen } = get();
        if (isFullscreen) {
          get().exitFullscreen();
        } else {
          get().enterFullscreen();
        }
      },

      enterFullscreen: () => {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen();
        }
        set({ isFullscreen: true });
      },

      exitFullscreen: () => {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
        set({ isFullscreen: false });
      },

      setTheme: (theme) => set({ theme }),
      toggleAnimations: () => set(state => ({ animationsEnabled: !state.animationsEnabled })),
    }),
    {
      name: 'config-store',
    }
  )
);