import { Match, Sport } from '../types';
import { getMatches as getMockMatches, updateMatch as updateMockMatch } from '../mockData';

/**
 * Betting Service
 * 
 * This service acts as an abstraction layer between the UI and the data source.
 * To connect to a real backend, simply replace the mock implementations with fetch/axios calls.
 */
export const bettingService = {
  /**
   * Get all matches, optionally filtered by sport
   */
  async getMatches(sport?: Sport | 'all'): Promise<Match[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const matches = getMockMatches();
    if (!sport || sport === 'all') return matches;
    return matches.filter(m => m.sport === sport);
  },

  /**
   * Get a single match by ID
   */
  async getMatchById(id: string): Promise<Match | undefined> {
    await new Promise(resolve => setTimeout(resolve, 200));
    const matches = getMockMatches();
    return matches.find(m => m.id === id);
  },

  /**
   * Update match data (Admin feature)
   */
  async updateMatch(match: Match): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    updateMockMatch(match);
  },

  /**
   * Place a bet
   */
  async placeBet(betData: any): Promise<{ success: boolean; betId?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const betId = 'B' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const newBet = { ...betData, id: betId, status: 'open', timestamp: new Date().toISOString() };
    
    const existing = JSON.parse(localStorage.getItem('wg_bets') || '[]');
    localStorage.setItem('wg_bets', JSON.stringify([newBet, ...existing]));
    
    return { success: true, betId };
  },

  /**
   * Get bet history
   */
  async getBetHistory(filter: 'all' | 'open' | 'settled' = 'all'): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const bets = JSON.parse(localStorage.getItem('wg_bets') || '[]');
    if (filter === 'all') return bets;
    return bets.filter((b: any) => b.status === filter);
  },

  /**
   * Get transaction statements
   */
  async getStatement(): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // In a real app, this would come from a transactions table
    const stored = localStorage.getItem('wg_statement');
    if (stored) return JSON.parse(stored);
    
    const initial = [
      { id: 'T1', type: 'deposit', amount: 50000, status: 'approved', timestamp: new Date(Date.now() - 86400000).toISOString(), method: 'UPI' },
      { id: 'T2', type: 'bet_stake', amount: -500, status: 'approved', timestamp: new Date(Date.now() - 43200000).toISOString() },
      { id: 'T3', type: 'bet_win', amount: 950, status: 'approved', timestamp: new Date(Date.now() - 3600000).toISOString() },
    ];
    localStorage.setItem('wg_statement', JSON.stringify(initial));
    return initial;
  }
};
