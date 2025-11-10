"use client"

import useSWR from "swr"
import { anomalyApi } from "@/lib/api-client"

/**
 * Hook for fetching anomalies for a disease
 */
export function useDiseaseAnomalies(diseaseId: string, days = 30) {
  const { data, error, isLoading, mutate } = useSWR(
    diseaseId ? [`disease-anomalies-${diseaseId}`, diseaseId, days] : null,
    async () => {
      const result = await anomalyApi.getDiseaseAnomalies(diseaseId, { days })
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
 * Hook for fetching anomalies for a location
 */
export function useLocationAnomalies(locationId: string, days = 30) {
  const { data, error, isLoading, mutate } = useSWR(
    locationId ? [`location-anomalies-${locationId}`, locationId, days] : null,
    async () => {
      const result = await anomalyApi.getLocationAnomalies(locationId, { days })
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 60000,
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
 * Hook for fetching all anomalies
 */
export function useAnomalies(severity?: string, days = 30) {
  const { data, error, isLoading, mutate } = useSWR(
    severity ? [`anomalies-${severity}`, severity, days] : ["anomalies", days],
    async () => {
      const result = await anomalyApi.getAnomalies(severity ? { severity, days } : { days })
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
