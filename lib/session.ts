'use client';
import { create } from 'zustand';

export type Session = {
  user_id: number | null;
  wallet: string | null;
  username?: string | null;
};

type State = {
  session: Session;
  setSession: (s: Session) => void;
  clear: () => void;
};

export const useSession = create<State>((set) => ({
  session: { user_id: null, wallet: null, username: null },
  setSession: (s) => {
    set({ session: s });
    if (typeof window !== 'undefined') localStorage.setItem('session', JSON.stringify(s));
  },
  clear: () => {
    set({ session: { user_id: null, wallet: null, username: null } });
    if (typeof window !== 'undefined') localStorage.removeItem('session');
  },
}));

export function loadSessionFromStorage(){
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem('session');
    if (raw) {
      const parsed = JSON.parse(raw);
      useSession.getState().setSession(parsed);
    }
  } catch {}
}
