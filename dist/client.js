"use strict";
// OpenProject API Client Factory
// Implements OpenProject API client with Basic Auth authentication using API key
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOpenProjectVersion = exports.validateOpenProjectConnection = exports.createOpenProjectClient = void 0;
const spectral_1 = require("@prismatic-io/spectral");
const http_1 = require("@prismatic-io/spectral/dist/clients/http");
/**
 * Creates an HTTP client configured for OpenProject API v3
 *
 * OpenProject uses Basic Auth with:
 * - Username: "apikey"
 * - Password: user's API key
 *
 * @param connection - Prismatic connection containing endpoint and API key
 * @returns Promise<HttpClient> - Configured HTTP client for OpenProject API
 */
const createOpenProjectClient = async (connection) => {
    // Validate required connection fields
    if (!connection?.fields?.endpoint) {
        throw new spectral_1.ConnectionError(connection, "OpenProject endpoint URL is required");
    }
    if (!connection?.fields?.apiKey) {
        throw new spectral_1.ConnectionError(connection, "OpenProject API key is required");
    }
    const endpoint = connection.fields.endpoint;
    const apiKey = connection.fields.apiKey;
    const timeout = connection.fields.timeout || 30000;
    const allowSelfSignedCerts = connection.fields.allowSelfSignedCerts || false;
    // Ensure endpoint ends with /api/v3
    const baseUrl = endpoint.endsWith("/api/v3")
        ? endpoint
        : `${endpoint.replace(/\/$/, "")}/api/v3`;
    // Create Basic Auth token for OpenProject API key authentication
    const basicAuthToken = Buffer.from(`apikey:${apiKey}`).toString("base64");
    // Handle self-signed SSL certificates if configured
    if (allowSelfSignedCerts) {
        // Temporarily disable SSL certificate verification for this process
        // NOTE: This reduces security and should only be used for self-signed certificates
        process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
    }
    return (0, http_1.createClient)({
        baseUrl,
        timeout,
        headers: {
            Authorization: `Basic ${basicAuthToken}`,
            "Content-Type": "application/json",
            Accept: "application/hal+json",
            "User-Agent": "Prismatic-OpenProject-Component/1.0.0",
        },
        // Enable response validation for HAL+JSON format
        responseType: "json",
    });
};
exports.createOpenProjectClient = createOpenProjectClient;
/**
 * Validates OpenProject connection by making a test request
 *
 * @param connection - Prismatic connection to validate
 * @returns Promise<boolean> - True if connection is valid
 */
const validateOpenProjectConnection = async (connection) => {
    try {
        const client = await (0, exports.createOpenProjectClient)(connection);
        // Test connection by fetching the API root
        const response = await client.get("");
        // Validate that we get a HAL+JSON response with OpenProject API structure
        if (response.data &&
            response.data._type === "Root" &&
            response.data._links) {
            return true;
        }
        return false;
    }
    catch (error) {
        // Log error for debugging but don't expose sensitive information
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        // Provide helpful guidance for SSL certificate issues
        if (errorMessage.includes('certificate') || errorMessage.includes('CERT_') || errorMessage.includes('self-signed')) {
            console.error("OpenProject connection validation failed due to SSL certificate issue:", errorMessage, "\nHint: If your OpenProject instance uses self-signed certificates, enable 'Allow Self-Signed SSL Certificates' in your connection configuration.");
        }
        else {
            console.error("OpenProject connection validation failed:", errorMessage);
        }
        return false;
    }
};
exports.validateOpenProjectConnection = validateOpenProjectConnection;
/**
 * Extracts OpenProject instance version from API root response
 *
 * @param connection - Prismatic connection
 * @returns Promise<string> - OpenProject version or "unknown"
 */
const getOpenProjectVersion = async (connection) => {
    try {
        const client = await (0, exports.createOpenProjectClient)(connection);
        const response = await client.get("");
        return (response.data?.instanceName || response.data?.coreVersion || "unknown");
    }
    catch (error) {
        return "unknown";
    }
};
exports.getOpenProjectVersion = getOpenProjectVersion;
//# sourceMappingURL=client.js.map