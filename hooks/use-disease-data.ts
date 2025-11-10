"use client"

import useSWR from "swr"
import { diseaseApi } from "@/lib/api-client"

export interface DiseaseData {
  id: string
  name: string
  cases: number
  trend: string
  color: string
}

/**
 * Hook for fetching disease cases data
 * Auto-refreshes every 30 seconds
 */
export function useDiseaseCases(diseaseId: string, days = 30) {
  const { data, error, isLoading, mutate } = useSWR(
    [`disease-cases-${diseaseId}`, diseaseId, days],
    async () => {
      const result = await diseaseApi.getDiseaseCases(diseaseId, { days })
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      refreshInterval: 30000, // Refresh every 30 seconds
      dedupingInterval: 10000, // Dedupe interval
    },
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}

/**
 * Hook for fetching all diseases
 */
export function useDiseases() {
  const { data, error, isLoading, mutate } = useSWR(
    "diseases",
    async () => {
      const result = await diseaseApi.getDiseases()
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 60000, // Refresh every minute
    },
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}

/**
 * Hook for fetching disease statistics
 */
export function useDiseaseStats(diseaseId: string) {
  const { data, error, isLoading, mutate } = useSWR(
    [`disease-stats-${diseaseId}`, diseaseId],
    async () => {
      const result = await diseaseApi.getDiseaseStats(diseaseId)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 60000, // Refresh every minute
    },
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}

/**
 * Hook for fetching disease trends
 */
export function useDiseaseTrends(diseaseId: string, days = 30) {
  const { data, error, isLoading, mutate } = useSWR(
    [`disease-trends-${diseaseId}`, diseaseId, days],
    async () => {
      const result = await diseaseApi.getDiseaseTrends(diseaseId, days)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 45000, // Refresh every 45 seconds
    },
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}
