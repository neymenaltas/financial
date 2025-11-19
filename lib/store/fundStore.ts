import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { FundStore } from '../types';

export const useFundStore = create<FundStore>()(
  devtools(
    persist(
      (set) => ({
        // State
        selectedFundId: null,
        filters: {
          category: '',
          risk: '',
        },

        // Actions
        setSelectedFundId: (id) => 
          set({ selectedFundId: id }, false, 'setSelectedFundId'),

        setFilters: (filters) =>
          set(
            (state) => ({
              filters: { ...state.filters, ...filters },
            }),
            false,
            'setFilters'
          ),
      }),
      {
        name: 'fund-store', // LocalStorage key
        partialize: (state) => ({
          filters: state.filters, // Only persist filters
        }),
      }
    ),
    {
      name: 'FundStore', // DevTools name
    }
  )
);

// Selectors (for optimized re-renders)
export const useSelectedFundId = () => useFundStore((state) => state.selectedFundId);
export const useFilters = () => useFundStore((state) => state.filters);
