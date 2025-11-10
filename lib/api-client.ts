interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  headers?: Record<string, string>
  body?: unknown
  params?: Record<string, string | number | boolean>
}

interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  status: number
}

/**
 * Base API request handler
 */
export async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
  const { method = "GET", headers = {}, body, params } = options

  try {
    // Build URL with query parameters
    const url = new URL(endpoint, process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api")

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value))
      })
    }

    // Add auth token if available
    const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null
    const defaultHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      ...headers,
    }

    if (token) {
      defaultHeaders.Authorization = `Bearer ${token}`
    }

    const response = await fetch(url.toString(), {
      method,
      headers: defaultHeaders,
      body: body ? JSON.stringify(body) : undefined,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}`)
    }

    return {
      success: true,
      data,
      status: response.status,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
    console.error(`[API Error] ${endpoint}:`, errorMessage)

    return {
      success: false,
      error: errorMessage,
      status: 0,
    }
  }
}

/**
 * Disease outbreak data endpoints
 */
export const diseaseApi = {
  // Get all diseases
  getDiseases: () => apiRequest("/diseases"),

  // Get disease cases by ID
  getDiseaseCases: (diseaseId: string, params?: { days?: number; region?: string }) =>
    apiRequest(`/diseases/${diseaseId}/cases`, { params: params as Record<string, string | number | boolean> }),

  // Get disease statistics
  getDiseaseStats: (diseaseId: string) => apiRequest(`/diseases/${diseaseId}/stats`),

  // Get disease trends
  getDiseaseTrends: (diseaseId: string, days = 30) => apiRequest(`/diseases/${diseaseId}/trends`, { params: { days } }),
}

/**
 * Location/Region data endpoints
 */
export const locationApi = {
  // Get all monitored locations
  getLocations: () => apiRequest("/locations"),

  // Get location details
  getLocation: (locationId: string) => apiRequest(`/locations/${locationId}`),

  // Get location disease data
  getLocationDiseases: (locationId: string) => apiRequest(`/locations/${locationId}/diseases`),

  // Get cases in location
  getLocationCases: (locationId: string, params?: { days?: number }) =>
    apiRequest(`/locations/${locationId}/cases`, { params: params as Record<string, string | number | boolean> }),
}

/**
 * Alert endpoints
 */
export const alertApi = {
  // Get active alerts
  getAlerts: (params?: { severity?: string; status?: string }) =>
    apiRequest("/alerts", { params: params as Record<string, string | number | boolean> }),

  // Get alerts for specific location
  getLocationAlerts: (locationId: string) => apiRequest(`/alerts/location/${locationId}`),

  // Get alerts for specific disease
  getDiseaseAlerts: (diseaseId: string) => apiRequest(`/alerts/disease/${diseaseId}`),

  // Create/Update alert
  updateAlert: (alertId: string, data: unknown) => apiRequest(`/alerts/${alertId}`, { method: "PUT", body: data }),

  // Acknowledge alert
  acknowledgeAlert: (alertId: string) => apiRequest(`/alerts/${alertId}/acknowledge`, { method: "POST" }),
}

/**
 * Anomaly detection endpoints
 */
export const anomalyApi = {
  // Get anomalies for disease
  getDiseaseAnomalies: (diseaseId: string, params?: { days?: number; threshold?: number }) =>
    apiRequest(`/anomalies/disease/${diseaseId}`, { params: params as Record<string, string | number | boolean> }),

  // Get anomalies for location
  getLocationAnomalies: (locationId: string, params?: { days?: number }) =>
    apiRequest(`/anomalies/location/${locationId}`, { params: params as Record<string, string | number | boolean> }),

  // Get all anomalies
  getAnomalies: (params?: { severity?: string; days?: number }) =>
    apiRequest("/anomalies", { params: params as Record<string, string | number | boolean> }),
}

/**
 * Forecast endpoints
 */
export const forecastApi = {
  // Get forecast for disease
  getDiseaseForecast: (diseaseId: string, days = 15) =>
    apiRequest(`/forecast/disease/${diseaseId}`, { params: { days } }),

  // Get forecast for location
  getLocationForecast: (locationId: string, days = 15) =>
    apiRequest(`/forecast/location/${locationId}`, { params: { days } }),

  // Get forecast for specific disease in location
  getLocationDiseaseForecast: (locationId: string, diseaseId: string, days = 15) =>
    apiRequest(`/forecast/location/${locationId}/disease/${diseaseId}`, { params: { days } }),
}

/**
 * Reports endpoints
 */
export const reportsApi = {
  // Get report summary
  getReportSummary: (params?: { startDate?: string; endDate?: string }) =>
    apiRequest("/reports/summary", { params: params as Record<string, string | number | boolean> }),

  // Get detailed report
  getDetailedReport: (params?: { startDate?: string; endDate?: string; region?: string }) =>
    apiRequest("/reports/detailed", { params: params as Record<string, string | number | boolean> }),

  // Export report
  exportReport: (format: "pdf" | "csv" = "pdf", params?: Record<string, string>) =>
    apiRequest("/reports/export", { params: { format, ...params } }),
}

/**
 * Upload endpoints for CSV analysis
 */
export const uploadApi = {
  analyzeCSV: async (file: File) => {
    try {
      const formData = new FormData()
      formData.append("file", file)

      const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null
      const url = new URL("/upload/analyze-csv", process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api")

      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}`)
      }

      return {
        success: true,
        data,
        status: response.status,
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Upload failed"
      console.error("[API Error] CSV Upload:", errorMessage)

      return {
        success: false,
        error: errorMessage,
        status: 0,
      }
    }
  },

  getUploadHistory: () => apiRequest("/upload/history"),

  getAnalysisResults: (uploadId: string) => apiRequest(`/upload/results/${uploadId}`),
}
