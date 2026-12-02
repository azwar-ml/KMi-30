'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { stocksAPI, adminAPI, healthAPI } from '@/lib/api';
import type {
  KMI30Company,
  StockDetails,
  AIMemo,
  ShariaComplianceSummary,
  ShariaCompliance,
  SystemHealth,
  GeminiPingResponse,
  ScraperLog,
  APILog,
} from '@/types/api';

// ============================================================================
// Stock Hooks
// ============================================================================

export const useKMI30 = () => {
  return useQuery({
    queryKey: ['stocks', 'kmi30'],
    queryFn: async () => {
      const { data } = await stocksAPI.getKMI30();
      return data as KMI30Company[];
    },
    staleTime: 5000,
  });
};

export const useStockDetails = (symbol: string | null | undefined) => {
  return useQuery({
    queryKey: ['stocks', 'details', symbol],
    queryFn: async () => {
      if (!symbol) throw new Error('Symbol is required');
      const { data } = await stocksAPI.getStockDetails(symbol);
      return data as StockDetails;
    },
    enabled: !!symbol,
    staleTime: 10000,
  });
};

export const useStockMemo = (symbol: string | null | undefined) => {
  return useQuery({
    queryKey: ['stocks', 'memo', symbol],
    queryFn: async () => {
      if (!symbol) throw new Error('Symbol is required');
      const { data } = await stocksAPI.getMemo(symbol);
      return data as AIMemo;
    },
    enabled: !!symbol,
    staleTime: 60000, // 1 minute - AI memos update less frequently
  });
};

export const useAllCompanies = (skip: number = 0, take: number = 20, search: string = '') => {
  return useQuery({
    queryKey: ['stocks', 'all', skip, take, search],
    queryFn: async () => {
      const { data } = await stocksAPI.getAllCompanies(skip, take, search);
      return data;
    },
    staleTime: 10000,
  });
};

export const useMarketNews = () => useQuery({
  queryKey: ['market', 'news'],
  queryFn: async () => (await stocksAPI.getMarketNews()).data,
  staleTime: 60000,
});
export const useMacroIndicators = () => useQuery({
  queryKey: ['market', 'macro'],
  queryFn: async () => (await stocksAPI.getMacroIndicators()).data,
  staleTime: 3600000,
});

// ============================================================================
// Shariah Compliance Hooks
// ============================================================================

export const useShariaStatus = () => {
  return useQuery({
    queryKey: ['shariah', 'status'],
    queryFn: async () => {
      const { data } = await stocksAPI.getShariaStatus();
      return data as ShariaComplianceSummary;
    },
    staleTime: 30000, // 30 seconds
  });
};

export const useNonCompliantStocks = () => {
  return useQuery({
    queryKey: ['shariah', 'non-compliant'],
    queryFn: async () => {
      const { data } = await stocksAPI.getNonCompliant();
      return data as ShariaCompliance[];
    },
    staleTime: 30000,
  });
};

// ============================================================================
// System Health Hooks
// ============================================================================

export const useSystemHealth = () => {
  return useQuery({
    queryKey: ['system', 'health'],
    queryFn: async () => {
      const { data } = await healthAPI.getHealth();
      return data as SystemHealth;
    },
    staleTime: 10000,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
};

export const useGeminiPing = (enabled = false) => {
  return useQuery({
    queryKey: ['system', 'gemini-ping'],
    queryFn: async () => {
      const { data } = await healthAPI.pingGemini();
      return data as GeminiPingResponse;
    },
    enabled,
    staleTime: 60000,
  });
};

// ============================================================================
// Admin Hooks
// ============================================================================

export const useScraperLogs = (enabled = false) => {
  return useQuery({
    queryKey: ['admin', 'logs', 'scraper'],
    queryFn: async () => {
      const { data } = await adminAPI.getScraperLogs();
      return data as ScraperLog[];
    },
    enabled,
    staleTime: 30000,
  });
};

export const useLatencyLogs = (enabled = false) => {
  return useQuery({
    queryKey: ['admin', 'logs', 'latency'],
    queryFn: async () => {
      const { data } = await adminAPI.getLatencyLogs();
      return data as APILog[];
    },
    enabled,
    staleTime: 30000,
  });
};

// ============================================================================
// Admin Mutations
// ============================================================================

export const useSyncLivePrices = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const { data } = await adminAPI.syncLivePrices();
      return data;
    },
    onSuccess: () => {
      // Invalidate KMI-30 data after sync
      queryClient.invalidateQueries({ queryKey: ['stocks', 'kmi30'] });
    },
  });
};

export const useSyncHistorical = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (symbols?: string[]) => {
      const { data } = await adminAPI.syncHistorical(symbols);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stocks'] });
    },
  });
};

export const useSyncPSXHeader = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const { data } = await adminAPI.syncPSXHeader();
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stocks'] });
    },
  });
};

export const useAuditShariah = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const { data } = await adminAPI.auditShariah();
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shariah'] });
    },
  });
};
