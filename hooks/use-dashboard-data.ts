"use client"

import { useAlerts } from "./use-alerts"
import { useDiseases } from "./use-disease-data"
import { useLocations } from "./use-location-data"

/**
 * Combined hook for fetching all dashboard data
 * Consolidates multiple SWR hooks for dashboard page
 */
export function useDashboardData() {
  const alerts = useAlerts()
  const diseases = useDiseases()
  const locations = useLocations()

  const isLoading = alerts.isLoading || diseases.isLoading || locations.isLoading
  const error = alerts.error || diseases.error || locations.error

  const mutateAll = () => {
    alerts.mutate()
    diseases.mutate()
    locations.mutate()
  }

  return {
    alerts: alerts.data,
    diseases: diseases.data,
    locations: locations.data,
    isLoading,
    error,
    mutateAll,
  }
}
