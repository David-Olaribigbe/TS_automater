"use strict";
// OpenProject Raw Request Action
// Generic HTTP request action for maximum flexibility with OpenProject API
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeRawRequest = void 0;
const spectral_1 = require("@prismatic-io/spectral");
const client_1 = require("../client");
const util_1 = require("../util");
/**
 * OpenProject Raw HTTP Request action
 * Generic action for making any HTTP request to the OpenProject API
 */
exports.makeRawRequest = (0, spectral_1.action)({
    display: {
        label: "Make Raw Request",
        description: "Make a raw HTTP request to any OpenProject API endpoint with full control over method, path, body, and parameters",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        method: (0, spectral_1.input)({
            label: "HTTP Method",
            type: "string",
            required: true,
            model: [
                { label: "GET", value: "GET" },
                { label: "POST", value: "POST" },
                { label: "PUT", value: "PUT" },
                { label: "PATCH", value: "PATCH" },
                { label: "DELETE", value: "DELETE" },
            ],
            default: "GET",
            comments: "The HTTP method for the request",
        }),
        path: (0, spectral_1.input)({
            label: "API Path",
            type: "string",
            required: true,
            comments: "The API endpoint path (relative to /api/v3). Do not include query parameters here.",
            placeholder: "work_packages",
            example: "projects/123/work_packages",
        }),
        requestBody: (0, spectral_1.input)({
            label: "Request Body (optional)",
            type: "text",
            required: false,
            comments: "JSON request body for POST, PUT, PATCH requests. Leave empty for GET and DELETE.",
            placeholder: JSON.stringify({
                "subject": "Example work package",
                "_links": {
                    "project": { "href": "/api/v3/projects/123" },
                    "type": { "href": "/api/v3/types/1" }
                }
            }, null, 2),
        }),
        queryParameters: (0, spectral_1.input)({
            label: "Query Parameters (optional)",
            type: "text",
            required: false,
            comments: "JSON object containing query parameters (e.g., filters, pagination, sorting)",
            placeholder: JSON.stringify({
                "pageSize": 20,
                "offset": 0,
                "filters": "[{\"status\":{\"operator\":\"=\",\"values\":[\"1\"]}}]",
                "sortBy": "updatedAt:desc"
            }, null, 2),
            example: JSON.stringify({
                "pageSize": 50,
                "offset": 0
            }, null, 2),
        }),
        customHeaders: (0, spectral_1.input)({
            label: "Custom Headers (optional)",
            type: "text",
            required: false,
            comments: "JSON object with additional HTTP headers. Basic auth and content-type are set automatically.",
            placeholder: JSON.stringify({
                "X-Custom-Header": "value",
                "Accept-Language": "en"
            }, null, 2),
        }),
    },
    perform: async (context, { connection, method, path, requestBody, queryParameters, customHeaders, }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            // Clean up the path - remove leading/trailing slashes, ensure it doesn't start with /api/v3
            let cleanPath = path.replace(/^\/+|\/+$/g, '');
            if (cleanPath.startsWith('api/v3/')) {
                cleanPath = cleanPath.substring(7);
            }
            // Parse query parameters if provided
            let queryParams = {};
            if (queryParameters) {
                try {
                    queryParams = JSON.parse(queryParameters);
                }
                catch (parseError) {
                    throw new Error(`Invalid JSON in query parameters: ${parseError instanceof Error ? parseError.message : 'Unknown parsing error'}`);
                }
            }
            // Parse custom headers if provided
            let headers = {};
            if (customHeaders) {
                try {
                    headers = JSON.parse(customHeaders);
                }
                catch (parseError) {
                    throw new Error(`Invalid JSON in custom headers: ${parseError instanceof Error ? parseError.message : 'Unknown parsing error'}`);
                }
            }
            // Build the URL with query parameters
            let requestUrl = `/${cleanPath}`;
            if (Object.keys(queryParams).length > 0) {
                const searchParams = new URLSearchParams();
                Object.entries(queryParams).forEach(([key, value]) => {
                    if (value !== undefined && value !== null) {
                        if (Array.isArray(value)) {
                            value.forEach(item => searchParams.append(key, String(item)));
                        }
                        else {
                            searchParams.append(key, String(value));
                        }
                    }
                });
                requestUrl += `?${searchParams.toString()}`;
            }
            // Parse request body if provided
            let parsedBody = null;
            if (requestBody && requestBody.trim()) {
                try {
                    parsedBody = JSON.parse(requestBody);
                }
                catch (parseError) {
                    throw new Error(`Invalid JSON in request body: ${parseError instanceof Error ? parseError.message : 'Unknown parsing error'}`);
                }
            }
            // Make the HTTP request based on method
            let response;
            const httpMethod = method.toUpperCase();
            switch (httpMethod) {
                case 'GET':
                    response = await client.get(requestUrl, { headers });
                    break;
                case 'POST':
                    response = await client.post(requestUrl, parsedBody, { headers });
                    break;
                case 'PUT':
                    response = await client.put(requestUrl, parsedBody, { headers });
                    break;
                case 'PATCH':
                    response = await client.patch(requestUrl, parsedBody, { headers });
                    break;
                case 'DELETE':
                    response = await client.delete(requestUrl, { headers });
                    break;
                default:
                    throw new Error(`Unsupported HTTP method: ${httpMethod}`);
            }
            // Log the successful request
            context.logger.info("Successfully made raw OpenProject API request", {
                method: httpMethod,
                path: requestUrl,
                statusCode: response.status,
                hasRequestBody: !!parsedBody,
                hasQueryParams: Object.keys(queryParams).length > 0,
                hasCustomHeaders: Object.keys(headers).length > 0,
            });
            // Return comprehensive response data
            return {
                data: {
                    response: response.data,
                    statusCode: response.status,
                    statusText: response.statusText,
                    headers: response.headers,
                    requestMetadata: {
                        method: httpMethod,
                        path: requestUrl,
                        hasRequestBody: !!parsedBody,
                        requestBodySize: parsedBody ? JSON.stringify(parsedBody).length : 0,
                        queryParameterCount: Object.keys(queryParams).length,
                        customHeaderCount: Object.keys(headers).length,
                        endpoint: `${httpMethod} ${requestUrl}`,
                    },
                },
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Raw Request: ${method} ${path}`);
        }
    },
});
//# sourceMappingURL=rawRequest.js.map