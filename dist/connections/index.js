"use strict";
// OpenProject Connection Definitions
// Implements API Key connection for OpenProject authentication
Object.defineProperty(exports, "__esModule", { value: true });
exports.connections = exports.apiKeyConnection = void 0;
const spectral_1 = require("@prismatic-io/spectral");
const client_1 = require("../client");
/**
 * OpenProject API Key connection
 * Uses Basic Auth with "apikey" username and user's API key as password
 */
exports.apiKeyConnection = (0, spectral_1.connection)({
    key: "apiKey",
    display: {
        label: "OpenProject API Key",
        description: "Connect to OpenProject using an API key with Basic Authentication",
        iconPath: "icon.png",
    },
    inputs: {
        endpoint: (0, spectral_1.input)({
            label: "OpenProject Instance URL",
            type: "string",
            required: true,
            comments: "The base URL of your OpenProject instance (e.g., https://mycompany.openproject.org)",
            example: "https://demo.openproject.org",
            placeholder: "https://yourcompany.openproject.org",
        }),
        apiKey: (0, spectral_1.input)({
            label: "API Key",
            type: "password",
            required: true,
            comments: "Your OpenProject API key. Find this in your OpenProject profile settings under 'Access tokens'.",
            placeholder: "Enter your OpenProject API key",
        }),
        timeout: (0, spectral_1.input)({
            label: "Request Timeout (ms)",
            type: "string",
            required: false,
            default: "30000",
            comments: "Request timeout in milliseconds. Default is 30 seconds.",
            clean: spectral_1.util.types.toInt,
        }),
        allowSelfSignedCerts: (0, spectral_1.input)({
            label: "Allow Self-Signed SSL Certificates",
            type: "boolean",
            required: false,
            default: "false",
            comments: "Enable this if your OpenProject instance uses self-signed SSL certificates. Warning: This reduces security.",
            clean: spectral_1.util.types.toBool,
        }),
    },
    perform: async (context, { endpoint, apiKey, timeout, allowSelfSignedCerts, }) => {
        // Validate the connection by attempting to connect to the OpenProject API
        const connectionData = {
            key: "test-connection",
            configVarKey: "test-config",
            fields: {
                endpoint,
                apiKey,
                timeout,
                allowSelfSignedCerts,
            },
        };
        const isValid = await (0, client_1.validateOpenProjectConnection)(connectionData);
        if (!isValid) {
            throw new Error("Failed to connect to OpenProject. Please verify your endpoint URL and API key are correct.");
        }
        context.logger.info("Successfully connected to OpenProject", {
            endpoint,
            hasApiKey: !!apiKey,
            timeout,
            allowSelfSignedCerts: !!allowSelfSignedCerts,
        });
        return {
            details: [
                {
                    key: "endpoint",
                    value: endpoint,
                },
                {
                    key: "timeout",
                    value: timeout?.toString() || "30000",
                },
                {
                    key: "allowSelfSignedCerts",
                    value: allowSelfSignedCerts ? "true" : "false",
                },
                {
                    key: "connectionStatus",
                    value: "Connected successfully",
                },
            ],
        };
    },
});
/**
 * Export all OpenProject connections
 */
exports.connections = [exports.apiKeyConnection];
//# sourceMappingURL=index.js.map