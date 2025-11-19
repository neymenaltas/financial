import { useQuery } from '@tanstack/react-query';
import { fakeBackend } from './fake-backend';
import { FundListResponse, FundDetailResponse } from '../types';

// Query Keys
export const queryKeys = {
  funds: ['funds'] as const,
  fundDetail: (id: string) => ['funds', id] as const,
  fundSearch: (query: string) => ['funds', 'search', query] as const,
};

// Hooks
export const useFunds = () => {
  return useQuery<FundListResponse>({
    queryKey: queryKeys.funds,
    queryFn: () => fakeBackend.getFunds(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};

export const useFundDetails = (id: string) => {
  return useQuery<FundDetailResponse | null>({
    queryKey: queryKeys.fundDetail(id),
    queryFn: () => fakeBackend.getFundDetails(id),
    staleTime: 3 * 60 * 1000, // 3 minutes
    gcTime: 10 * 60 * 1000,
    enabled: !!id, // Only run if id exists
  });
};

export const useSearchFunds = (query: string) => {
  return useQuery<FundListResponse>({
    queryKey: queryKeys.fundSearch(query),
    queryFn: () => fakeBackend.searchFunds(query),
    staleTime: 2 * 60 * 1000, // 2 minutes
    enabled: query.length > 0,
  });
};
