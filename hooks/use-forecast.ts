"use client"

import useSWR from "swr"
import { forecastApi } from "@/lib/api-client"

/**
 * Hook for fetching disease forecast
 */
export function useDiseaseForecast(diseaseId: string, days = 15) {
  const { data, error, isLoading, mutate } = useSWR(
    diseaseId ? [`disease-forecast-${diseaseId}`, diseaseId, days] : null,
    async () => {
      const result = await forecastApi.getDiseaseForecast(diseaseId, days)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 120000, // Refresh every 2 minutes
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
 * Hook for fetching location forecast
 */
export function useLocationForecast(locationId: string, days = 15) {
  const { data, error, isLoading, mutate } = useSWR(
    locationId ? [`location-forecast-${locationId}`, locationId, days] : null,
    async () => {
      const result = await forecastApi.getLocationForecast(locationId, days)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 120000,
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
 * Hook for fetching forecast for disease in location
 */
export function useLocationDiseaseForecast(locationId: string, diseaseId: string, days = 15) {
  const { data, error, isLoading, mutate } = useSWR(
    locationId && diseaseId
      ? [`location-disease-forecast-${locationId}-${diseaseId}`, locationId, diseaseId, days]
      : null,
    async () => {
      const result = await forecastApi.getLocationDiseaseForecast(locationId, diseaseId, days)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 120000,
    },
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}
