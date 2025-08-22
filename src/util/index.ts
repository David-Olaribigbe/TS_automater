// OpenProject Utility Functions
// Implements utility functions for response parsing, error handling, and data transformation

import { ActionLogger } from "@prismatic-io/spectral";
import { OpenProjectPaginationMeta } from "../types";

/**
 * OpenProject-specific error response structure
 */
export interface OpenProjectError {
  _type: "Error";
  errorIdentifier: string;
  message: string;
  details?: {
    attribute?: string;
    messages?: string[];
  }[];
  _embedded?: {
    details?: {
      attribute: string;
      message: string;
    }[];
  };
}

/**
 * OpenProject API error with HTTP context
 */
export interface OpenProjectApiError extends Error {
  statusCode?: number;
  response?: {
    data?: OpenProjectError;
    status?: number;
    statusText?: string;
  };
  isOpenProjectError: true;
}

/**
 * Handles OpenProject API errors with proper logging and context
 *
 * @param error - The caught error object
 * @param logger - Prismatic logger instance
 * @param actionContext - Context of the action where error occurred
 * @throws OpenProjectApiError with detailed error information
 */
export const handleOpenProjectError = (
  error: unknown,
  logger: ActionLogger,
  actionContext: string,
): never => {
  let errorMessage = "An unknown error occurred";
  let statusCode: number | undefined;
  let openProjectError: OpenProjectError | undefined;

  // Handle axios/HTTP client errors
  if (error && typeof error === "object" && "response" in error) {
    const httpError = error as any;
    statusCode = httpError.response?.status;
    const responseData = httpError.response?.data;

    // Parse OpenProject-specific error format
    if (responseData && responseData._type === "Error") {
      openProjectError = responseData as OpenProjectError;
      errorMessage = openProjectError.message;

      // Include validation details if available
      if (openProjectError.details && openProjectError.details.length > 0) {
        const validationErrors = openProjectError.details
          .map(
            (detail) => `${detail.attribute}: ${detail.messages?.join(", ")}`,
          )
          .join("; ");
        errorMessage += ` - Validation errors: ${validationErrors}`;
      }

      // Include embedded error details
      if (openProjectError._embedded?.details) {
        const embeddedErrors = openProjectError._embedded.details
          .map((detail) => `${detail.attribute}: ${detail.message}`)
          .join("; ");
        errorMessage += ` - Additional details: ${embeddedErrors}`;
      }
    } else if (httpError.response?.statusText) {
      errorMessage = httpError.response.statusText;
    } else if (httpError.message) {
      errorMessage = httpError.message;
    }
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  // Map common HTTP status codes to user-friendly messages
  const statusMessages: Record<number, string> = {
    400: "Bad Request - The request was invalid or malformed",
    401: "Unauthorized - Invalid API key or authentication required",
    403: "Forbidden - Access denied for this resource",
    404: "Not Found - The requested resource does not exist",
    409: "Conflict - The request conflicts with current state",
    422: "Unprocessable Entity - Invalid data provided",
    429: "Too Many Requests - Rate limit exceeded",
    500: "Internal Server Error - OpenProject server error",
    502: "Bad Gateway - OpenProject server is temporarily unavailable",
    503: "Service Unavailable - OpenProject server is temporarily down",
  };

  const contextualMessage =
    statusCode && statusMessages[statusCode]
      ? `${statusMessages[statusCode]}: ${errorMessage}`
      : errorMessage;

  // Log comprehensive error details
  logger.error(`${actionContext} failed`, {
    statusCode,
    errorMessage,
    openProjectError,
    originalError: error,
  });

  // Create and throw OpenProject-specific error
  const apiError = new Error(
    `Failed to ${actionContext.toLowerCase()}${statusCode ? ` (HTTP ${statusCode})` : ""}: ${contextualMessage}`,
  ) as OpenProjectApiError;

  if (statusCode !== undefined) {
    apiError.statusCode = statusCode;
  }
  apiError.response =
    error && typeof error === "object" && "response" in error
      ? (error as any).response
      : undefined;
  apiError.isOpenProjectError = true;

  throw apiError;
};

/**
 * Parse HAL+JSON response from OpenProject API
 * Extracts main data, embedded resources, and navigation links
 *
 * @param response - Raw HTTP response from OpenProject API
 * @returns Parsed response with extracted data and metadata
 */
export const parseHalJsonResponse = <T = any>(
  response: any,
): {
  data: T;
  embedded?: Record<string, any> | undefined;
  links?: Record<string, any> | undefined;
  meta?: OpenProjectPaginationMeta | undefined;
} => {
  if (!response || typeof response !== "object") {
    return { data: response };
  }

  const { _embedded, _links, _type, total, count, pageSize, offset, ...data } =
    response;

  // Extract pagination metadata if present
  const meta: OpenProjectPaginationMeta | undefined =
    typeof total === "number" || typeof count === "number"
      ? {
          total: total || 0,
          count: count || 0,
          pageSize: pageSize || 20,
          offset: offset || 0,
        }
      : undefined;

  return {
    data: data as T,
    embedded: _embedded,
    links: _links,
    meta,
  };
};

/**
 * Extract pagination metadata from OpenProject API response
 *
 * @param response - OpenProject API response
 * @returns Pagination metadata or null if not available
 */
export const extractPaginationMeta = (
  response: any,
): OpenProjectPaginationMeta | null => {
  if (!response || typeof response !== "object") {
    return null;
  }

  const { total, count, pageSize, offset } = response;

  if (typeof total === "number" || typeof count === "number") {
    return {
      total: total || 0,
      count: count || 0,
      pageSize: pageSize || 20,
      offset: offset || 0,
    };
  }

  return null;
};

/**
 * Extract embedded resources from HAL+JSON response
 *
 * @param response - OpenProject API response
 * @param resourceKey - Key of the embedded resource to extract
 * @returns Array of embedded resources or empty array
 */
export const extractEmbeddedResources = <T = any>(
  response: any,
  resourceKey: string,
): T[] => {
  if (!response?._embedded?.[resourceKey]) {
    return [];
  }

  const embedded = response._embedded[resourceKey];
  return Array.isArray(embedded) ? embedded : [embedded];
};

/**
 * Extract navigation links from HAL+JSON response
 *
 * @param response - OpenProject API response
 * @returns Object containing navigation links
 */
export const extractLinks = (
  response: any,
): Record<string, { href: string; title?: string }> => {
  if (!response?._links || typeof response._links !== "object") {
    return {};
  }

  return response._links;
};

/**
 * Build OpenProject API URL with query parameters
 *
 * @param baseUrlOrPath - Base API URL or relative path
 * @param params - Query parameters
 * @param clientBaseUrl - Optional client base URL (for relative paths)
 * @returns Complete URL with encoded parameters
 */
export const buildApiUrl = (
  baseUrlOrPath: string,
  params: Record<string, any> = {},
  clientBaseUrl?: string,
): string => {
  let fullUrl: string;
  
  // Check if baseUrlOrPath is a relative path (starts with /)
  if (baseUrlOrPath.startsWith('/') && clientBaseUrl) {
    // Remove trailing slash from clientBaseUrl and combine with path
    const cleanClientBaseUrl = clientBaseUrl.replace(/\/$/, '');
    fullUrl = `${cleanClientBaseUrl}${baseUrlOrPath}`;
  } else if (baseUrlOrPath.startsWith('/')) {
    // Relative path but no clientBaseUrl provided - this is likely the error case
    throw new Error(`buildApiUrl called with relative path "${baseUrlOrPath}" but no clientBaseUrl provided. Please pass the client's base URL as the third parameter.`);
  } else {
    // Assume it's already a complete URL
    fullUrl = baseUrlOrPath;
  }

  const url = new URL(fullUrl);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        // Handle array parameters (e.g., filters)
        value.forEach((item) => url.searchParams.append(key, String(item)));
      } else {
        url.searchParams.append(key, String(value));
      }
    }
  });

  return url.toString();
};

/**
 * Retry function with exponential backoff for OpenProject API calls
 *
 * @param fn - Function to retry
 * @param maxRetries - Maximum number of retries
 * @param baseDelay - Base delay in milliseconds
 * @returns Promise with the result of the function
 */
export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000,
): Promise<T> => {
  let lastError: any;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      // Don't retry on client errors (4xx) except 429 (rate limit)
      if (error && typeof error === "object" && "response" in error) {
        const status = (error as any).response?.status;
        if (status >= 400 && status < 500 && status !== 429) {
          throw error;
        }
      }

      // Don't wait after the last attempt
      if (attempt < maxRetries) {
        const delay = baseDelay * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
};
