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
export declare const handleOpenProjectError: (error: unknown, logger: ActionLogger, actionContext: string) => never;
/**
 * Parse HAL+JSON response from OpenProject API
 * Extracts main data, embedded resources, and navigation links
 *
 * @param response - Raw HTTP response from OpenProject API
 * @returns Parsed response with extracted data and metadata
 */
export declare const parseHalJsonResponse: <T = any>(response: any) => {
    data: T;
    embedded?: Record<string, any> | undefined;
    links?: Record<string, any> | undefined;
    meta?: OpenProjectPaginationMeta | undefined;
};
/**
 * Extract pagination metadata from OpenProject API response
 *
 * @param response - OpenProject API response
 * @returns Pagination metadata or null if not available
 */
export declare const extractPaginationMeta: (response: any) => OpenProjectPaginationMeta | null;
/**
 * Extract embedded resources from HAL+JSON response
 *
 * @param response - OpenProject API response
 * @param resourceKey - Key of the embedded resource to extract
 * @returns Array of embedded resources or empty array
 */
export declare const extractEmbeddedResources: <T = any>(response: any, resourceKey: string) => T[];
/**
 * Extract navigation links from HAL+JSON response
 *
 * @param response - OpenProject API response
 * @returns Object containing navigation links
 */
export declare const extractLinks: (response: any) => Record<string, {
    href: string;
    title?: string;
}>;
/**
 * Build OpenProject API URL with query parameters
 *
 * @param baseUrlOrPath - Base API URL or relative path
 * @param params - Query parameters
 * @param clientBaseUrl - Optional client base URL (for relative paths)
 * @returns Complete URL with encoded parameters
 */
export declare const buildApiUrl: (baseUrlOrPath: string, params?: Record<string, any>, clientBaseUrl?: string) => string;
/**
 * Retry function with exponential backoff for OpenProject API calls
 *
 * @param fn - Function to retry
 * @param maxRetries - Maximum number of retries
 * @param baseDelay - Base delay in milliseconds
 * @returns Promise with the result of the function
 */
export declare const retryWithBackoff: <T>(fn: () => Promise<T>, maxRetries?: number, baseDelay?: number) => Promise<T>;
//# sourceMappingURL=index.d.ts.map