"use client"

import useSWR from "swr"
import { alertApi } from "@/lib/api-client"

/**
 * Hook for fetching active alerts
 * Real-time updates every 15 seconds
 */
export function useAlerts(severity?: string) {
  const { data, error, isLoading, mutate } = useSWR(
    severity ? [`alerts-${severity}`, severity] : "alerts",
    async () => {
      const result = await alertApi.getAlerts(severity ? { severity } : undefined)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      refreshInterval: 15000, // Refresh every 15 seconds for real-time alerts
      dedupingInterval: 5000,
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
 * Hook for fetching alerts for a specific location
 */
export function useLocationAlerts(locationId: string) {
  const { data, error, isLoading, mutate } = useSWR(
    locationId ? [`location-alerts-${locationId}`, locationId] : null,
    async () => {
      const result = await alertApi.getLocationAlerts(locationId)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 20000, // Refresh every 20 seconds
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
 * Hook for fetching alerts for a specific disease
 */
export function useDiseaseAlerts(diseaseId: string) {
  const { data, error, isLoading, mutate } = useSWR(
    diseaseId ? [`disease-alerts-${diseaseId}`, diseaseId] : null,
    async () => {
      const result = await alertApi.getDiseaseAlerts(diseaseId)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 20000, // Refresh every 20 seconds
    },
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}
