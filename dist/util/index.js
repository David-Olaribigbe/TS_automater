"use strict";
// OpenProject Utility Functions
// Implements utility functions for response parsing, error handling, and data transformation
Object.defineProperty(exports, "__esModule", { value: true });
exports.retryWithBackoff = exports.buildApiUrl = exports.extractLinks = exports.extractEmbeddedResources = exports.extractPaginationMeta = exports.parseHalJsonResponse = exports.handleOpenProjectError = void 0;
/**
 * Handles OpenProject API errors with proper logging and context
 *
 * @param error - The caught error object
 * @param logger - Prismatic logger instance
 * @param actionContext - Context of the action where error occurred
 * @throws OpenProjectApiError with detailed error information
 */
const handleOpenProjectError = (error, logger, actionContext) => {
    let errorMessage = "An unknown error occurred";
    let statusCode;
    let openProjectError;
    // Handle axios/HTTP client errors
    if (error && typeof error === "object" && "response" in error) {
        const httpError = error;
        statusCode = httpError.response?.status;
        const responseData = httpError.response?.data;
        // Parse OpenProject-specific error format
        if (responseData && responseData._type === "Error") {
            openProjectError = responseData;
            errorMessage = openProjectError.message;
            // Include validation details if available
            if (openProjectError.details && openProjectError.details.length > 0) {
                const validationErrors = openProjectError.details
                    .map((detail) => `${detail.attribute}: ${detail.messages?.join(", ")}`)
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
        }
        else if (httpError.response?.statusText) {
            errorMessage = httpError.response.statusText;
        }
        else if (httpError.message) {
            errorMessage = httpError.message;
        }
    }
    else if (error instanceof Error) {
        errorMessage = error.message;
    }
    // Map common HTTP status codes to user-friendly messages
    const statusMessages = {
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
    const contextualMessage = statusCode && statusMessages[statusCode]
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
    const apiError = new Error(`Failed to ${actionContext.toLowerCase()}${statusCode ? ` (HTTP ${statusCode})` : ""}: ${contextualMessage}`);
    if (statusCode !== undefined) {
        apiError.statusCode = statusCode;
    }
    apiError.response =
        error && typeof error === "object" && "response" in error
            ? error.response
            : undefined;
    apiError.isOpenProjectError = true;
    throw apiError;
};
exports.handleOpenProjectError = handleOpenProjectError;
/**
 * Parse HAL+JSON response from OpenProject API
 * Extracts main data, embedded resources, and navigation links
 *
 * @param response - Raw HTTP response from OpenProject API
 * @returns Parsed response with extracted data and metadata
 */
const parseHalJsonResponse = (response) => {
    if (!response || typeof response !== "object") {
        return { data: response };
    }
    const { _embedded, _links, _type, total, count, pageSize, offset, ...data } = response;
    // Extract pagination metadata if present
    const meta = typeof total === "number" || typeof count === "number"
        ? {
            total: total || 0,
            count: count || 0,
            pageSize: pageSize || 20,
            offset: offset || 0,
        }
        : undefined;
    return {
        data: data,
        embedded: _embedded,
        links: _links,
        meta,
    };
};
exports.parseHalJsonResponse = parseHalJsonResponse;
/**
 * Extract pagination metadata from OpenProject API response
 *
 * @param response - OpenProject API response
 * @returns Pagination metadata or null if not available
 */
const extractPaginationMeta = (response) => {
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
exports.extractPaginationMeta = extractPaginationMeta;
/**
 * Extract embedded resources from HAL+JSON response
 *
 * @param response - OpenProject API response
 * @param resourceKey - Key of the embedded resource to extract
 * @returns Array of embedded resources or empty array
 */
const extractEmbeddedResources = (response, resourceKey) => {
    if (!response?._embedded?.[resourceKey]) {
        return [];
    }
    const embedded = response._embedded[resourceKey];
    return Array.isArray(embedded) ? embedded : [embedded];
};
exports.extractEmbeddedResources = extractEmbeddedResources;
/**
 * Extract navigation links from HAL+JSON response
 *
 * @param response - OpenProject API response
 * @returns Object containing navigation links
 */
const extractLinks = (response) => {
    if (!response?._links || typeof response._links !== "object") {
        return {};
    }
    return response._links;
};
exports.extractLinks = extractLinks;
/**
 * Build OpenProject API URL with query parameters
 *
 * @param baseUrlOrPath - Base API URL or relative path
 * @param params - Query parameters
 * @param clientBaseUrl - Optional client base URL (for relative paths)
 * @returns Complete URL with encoded parameters
 */
const buildApiUrl = (baseUrlOrPath, params = {}, clientBaseUrl) => {
    let fullUrl;
    // Check if baseUrlOrPath is a relative path (starts with /)
    if (baseUrlOrPath.startsWith('/') && clientBaseUrl) {
        // Remove trailing slash from clientBaseUrl and combine with path
        const cleanClientBaseUrl = clientBaseUrl.replace(/\/$/, '');
        fullUrl = `${cleanClientBaseUrl}${baseUrlOrPath}`;
    }
    else if (baseUrlOrPath.startsWith('/')) {
        // Relative path but no clientBaseUrl provided - this is likely the error case
        throw new Error(`buildApiUrl called with relative path "${baseUrlOrPath}" but no clientBaseUrl provided. Please pass the client's base URL as the third parameter.`);
    }
    else {
        // Assume it's already a complete URL
        fullUrl = baseUrlOrPath;
    }
    const url = new URL(fullUrl);
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            if (Array.isArray(value)) {
                // Handle array parameters (e.g., filters)
                value.forEach((item) => url.searchParams.append(key, String(item)));
            }
            else {
                url.searchParams.append(key, String(value));
            }
        }
    });
    return url.toString();
};
exports.buildApiUrl = buildApiUrl;
/**
 * Retry function with exponential backoff for OpenProject API calls
 *
 * @param fn - Function to retry
 * @param maxRetries - Maximum number of retries
 * @param baseDelay - Base delay in milliseconds
 * @returns Promise with the result of the function
 */
const retryWithBackoff = async (fn, maxRetries = 3, baseDelay = 1000) => {
    let lastError;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        }
        catch (error) {
            lastError = error;
            // Don't retry on client errors (4xx) except 429 (rate limit)
            if (error && typeof error === "object" && "response" in error) {
                const status = error.response?.status;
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
exports.retryWithBackoff = retryWithBackoff;
//# sourceMappingURL=index.js.map