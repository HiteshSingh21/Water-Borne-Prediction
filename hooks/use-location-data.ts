"use client"

import useSWR from "swr"
import { locationApi } from "@/lib/api-client"

/**
 * Hook for fetching all monitored locations
 */
export function useLocations() {
  const { data, error, isLoading, mutate } = useSWR(
    "locations",
    async () => {
      const result = await locationApi.getLocations()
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
 * Hook for fetching specific location data
 */
export function useLocation(locationId: string) {
  const { data, error, isLoading, mutate } = useSWR(
    locationId ? [`location-${locationId}`, locationId] : null,
    async () => {
      const result = await locationApi.getLocation(locationId)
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
 * Hook for fetching diseases in a location
 */
export function useLocationDiseases(locationId: string) {
  const { data, error, isLoading, mutate } = useSWR(
    locationId ? [`location-diseases-${locationId}`, locationId] : null,
    async () => {
      const result = await locationApi.getLocationDiseases(locationId)
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 30000, // Refresh every 30 seconds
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
 * Hook for fetching location cases
 */
export function useLocationCases(locationId: string, days = 30) {
  const { data, error, isLoading, mutate } = useSWR(
    locationId ? [`location-cases-${locationId}`, locationId, days] : null,
    async () => {
      const result = await locationApi.getLocationCases(locationId, { days })
      return result.success ? result.data : null
    },
    {
      revalidateOnFocus: false,
      refreshInterval: 30000, // Refresh every 30 seconds
    },
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}
