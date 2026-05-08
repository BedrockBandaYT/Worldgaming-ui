import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Bet, Transaction } from './types';

interface AuthState {
  user: User | null;
  isAdmin: boolean;
  login: (username: string, password?: string) => boolean;
  adminLogin: (username: string, password?: string) => boolean;
  logout: () => void;
  updateBalance: (newBalance: number) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null, // Default to null, start unauthenticated
      isAdmin: false,
    login: (username, password) => {
        // Any normal user login
        // Real credentials verification
        if ((username === 'user1' && password === 'user123') || (username === 'test' && password === 'test')) {
           set({
            user: { id: `u_${Date.now()}`, username, role: 'user', balance: 0, bettingEnabled: true, status: 'active' },
            isAdmin: false
          });
          return true;
        }
        return false;
      },
      adminLogin: (username, password) => {
        // Real credentials verification
        if (username === 'admin' && password === 'admin123') {
          set({
            user: { id: 'a1', username, role: 'superadmin', balance: 0, bettingEnabled: true, status: 'active' },
            isAdmin: true
          });
          return true;
        }
        return false;
      },
      logout: () => set({ user: null, isAdmin: false }),
      updateBalance: (newBalance) => set((state) => ({
        user: state.user ? { ...state.user, balance: newBalance } : null
      }))
    }),
    {
      name: 'wg-auth-storage',
    }
  )
);

interface BetSlipState {
  selections: Array<{
    matchId: string;
    marketId: string;
    selectionId: string;
    selectionName: string;
    odds: number;
    matchName: string;
    marketName: string;
  }>;
  addSelection: (selection: any) => void;
  removeSelection: (selectionId: string) => void;
  clearSlip: () => void;
  stake: number;
  setStake: (stake: number) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const useBetSlipStore = create<BetSlipState>((set) => ({
  selections: [],
  stake: 100,
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
  addSelection: (selection) => set((state) => {
    const exists = state.selections.some(s => s.selectionId === selection.selectionId);
    if (exists) {
      return { selections: state.selections.filter(s => s.selectionId !== selection.selectionId) };
    }
    // Only one selection per market for simplicity in Phase 1
    const filtered = state.selections.filter(s => s.marketId !== selection.marketId);
    return { selections: [...filtered, selection] };
  }),
  removeSelection: (selectionId) => set((state) => ({
    selections: state.selections.filter(s => s.selectionId !== selectionId)
  })),
  clearSlip: () => set({ selections: [] }),
  setStake: (stake) => set({ stake })
}));
