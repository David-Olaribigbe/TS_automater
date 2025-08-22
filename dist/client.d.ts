import { Connection } from "@prismatic-io/spectral";
import { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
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
export declare const createOpenProjectClient: (connection: Connection) => Promise<HttpClient>;
/**
 * Validates OpenProject connection by making a test request
 *
 * @param connection - Prismatic connection to validate
 * @returns Promise<boolean> - True if connection is valid
 */
export declare const validateOpenProjectConnection: (connection: Connection) => Promise<boolean>;
/**
 * Extracts OpenProject instance version from API root response
 *
 * @param connection - Prismatic connection
 * @returns Promise<string> - OpenProject version or "unknown"
 */
export declare const getOpenProjectVersion: (connection: Connection) => Promise<string>;
//# sourceMappingURL=client.d.ts.map