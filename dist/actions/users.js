"use strict";
// OpenProject User Actions
// Implements CRUD operations for users
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = exports.createUser = exports.getCurrentUser = exports.getUser = exports.listUsers = void 0;
const spectral_1 = require("@prismatic-io/spectral");
const client_1 = require("../client");
const util_1 = require("../util");
/**
 * List Users action
 * Retrieves a paginated list of users with optional filtering
 */
exports.listUsers = (0, spectral_1.action)({
    display: {
        label: "List Users",
        description: "Retrieve a list of users from OpenProject with optional filtering and pagination",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        status: (0, spectral_1.input)({
            label: "Status Filter (optional)",
            type: "string",
            required: false,
            comments: "Filter by user status: active, locked, invited, or registered",
            example: "active",
        }),
        name: (0, spectral_1.input)({
            label: "Name Filter (optional)",
            type: "string",
            required: false,
            comments: "Filter users by name (partial match)",
            example: "John",
        }),
        login: (0, spectral_1.input)({
            label: "Login Filter (optional)",
            type: "string",
            required: false,
            comments: "Filter users by login (partial match)",
            example: "john.doe",
        }),
        group: (0, spectral_1.input)({
            label: "Group (optional)",
            type: "string",
            required: false,
            comments: "Filter by group ID",
            example: "5",
        }),
        pageSize: (0, spectral_1.input)({
            label: "Page Size",
            type: "string",
            required: false,
            default: "20",
            comments: "Number of users to return per page (max 100)",
            clean: spectral_1.util.types.toInt,
        }),
        offset: (0, spectral_1.input)({
            label: "Offset",
            type: "string",
            required: false,
            default: "0",
            comments: "Number of users to skip (for pagination)",
            clean: spectral_1.util.types.toInt,
        }),
        sortBy: (0, spectral_1.input)({
            label: "Sort By (optional)",
            type: "string",
            required: false,
            comments: "Sort field and direction (e.g., 'name:asc', 'login:asc', 'createdAt:desc')",
            example: "name:asc",
        }),
    },
    perform: async (context, { connection, status, name, login, group, pageSize, offset, sortBy }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            // Build query parameters
            const queryParams = {
                pageSize: Math.min(pageSize || 20, 100), // Cap at 100
                offset: offset || 0,
            };
            if (sortBy) {
                queryParams.sortBy = sortBy;
            }
            // Build filters array for OpenProject API
            const filters = [];
            if (status) {
                filters.push(`status=(=${status})`);
            }
            if (name) {
                filters.push(`name=(**,'${name}'**)`);
            }
            if (login) {
                filters.push(`login=(**,'${login}'**)`);
            }
            if (group) {
                filters.push(`group=(id,'${group}')`);
            }
            if (filters.length > 0) {
                queryParams.filters = JSON.stringify(filters);
            }
            // Get the base URL from the connection
            const endpoint = connection.fields.endpoint;
            const baseUrl = endpoint.endsWith("/api/v3")
                ? endpoint
                : `${endpoint.replace(/\/$/, "")}/api/v3`;
            const url = (0, util_1.buildApiUrl)("/users", queryParams, baseUrl);
            const response = await client.get(url);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully retrieved users", {
                total: parsedResponse.meta?.total,
                count: parsedResponse.meta?.count,
                pageSize: parsedResponse.meta?.pageSize,
                offset: parsedResponse.meta?.offset,
            });
            return {
                data: {
                    users: parsedResponse.embedded?.elements || [],
                    pagination: parsedResponse.meta,
                    links: parsedResponse.links,
                },
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "List Users");
        }
    },
});
/**
 * Get User action
 * Retrieves a single user by ID
 */
exports.getUser = (0, spectral_1.action)({
    display: {
        label: "Get User",
        description: "Retrieve a single user by their ID",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        userId: (0, spectral_1.input)({
            label: "User ID",
            type: "string",
            required: true,
            comments: "The ID of the user to retrieve",
            example: "123",
            clean: spectral_1.util.types.toInt,
        }),
    },
    perform: async (context, { connection, userId }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const response = await client.get(`/users/${userId}`);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully retrieved user", {
                userId,
                name: parsedResponse.data.name,
                login: parsedResponse.data.login,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Get User ${userId}`);
        }
    },
});
/**
 * Get Current User action
 * Retrieves the current authenticated user
 */
exports.getCurrentUser = (0, spectral_1.action)({
    display: {
        label: "Get Current User",
        description: "Retrieve information about the current authenticated user",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
    },
    perform: async (context, { connection }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const response = await client.get("/users/me");
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully retrieved current user", {
                userId: parsedResponse.data.id,
                name: parsedResponse.data.name,
                login: parsedResponse.data.login,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "Get Current User");
        }
    },
});
/**
 * Create User action
 * Creates a new user (requires admin privileges)
 */
exports.createUser = (0, spectral_1.action)({
    display: {
        label: "Create User",
        description: "Create a new user in OpenProject (requires admin privileges)",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        login: (0, spectral_1.input)({
            label: "Login",
            type: "string",
            required: true,
            comments: "Unique login name for the user",
            example: "john.doe",
        }),
        email: (0, spectral_1.input)({
            label: "Email",
            type: "string",
            required: true,
            comments: "Email address for the user",
            example: "john.doe@example.com",
        }),
        firstName: (0, spectral_1.input)({
            label: "First Name",
            type: "string",
            required: true,
            comments: "First name of the user",
            example: "John",
        }),
        lastName: (0, spectral_1.input)({
            label: "Last Name",
            type: "string",
            required: true,
            comments: "Last name of the user",
            example: "Doe",
        }),
        password: (0, spectral_1.input)({
            label: "Password (optional)",
            type: "password",
            required: false,
            comments: "Password for the user. If not provided, user will need to set password on first login",
        }),
        admin: (0, spectral_1.input)({
            label: "Admin User",
            type: "boolean",
            required: false,
            default: "false",
            comments: "Whether the user should have admin privileges",
        }),
        language: (0, spectral_1.input)({
            label: "Language (optional)",
            type: "string",
            required: false,
            default: "en",
            comments: "User's preferred language (ISO 639-1 code)",
            example: "en",
        }),
        status: (0, spectral_1.input)({
            label: "Status (optional)",
            type: "string",
            required: false,
            default: "active",
            comments: "User status: active, locked, invited, or registered",
            example: "active",
        }),
    },
    perform: async (context, { connection, login, email, firstName, lastName, password, admin, language, status, }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const userData = {
                login: login,
                email: email,
                firstName: firstName,
                lastName: lastName,
                admin: Boolean(admin) || false,
                language: language || "en",
                status: status || "active",
            };
            if (password) {
                userData.password = password;
            }
            const response = await client.post("/users", userData);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully created user", {
                userId: parsedResponse.data.id,
                login: parsedResponse.data.login,
                name: parsedResponse.data.name,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "Create User");
        }
    },
});
/**
 * Update User action
 * Updates an existing user (requires admin privileges or user updating themselves)
 */
exports.updateUser = (0, spectral_1.action)({
    display: {
        label: "Update User",
        description: "Update an existing user in OpenProject",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        userId: (0, spectral_1.input)({
            label: "User ID",
            type: "string",
            required: true,
            comments: "The ID of the user to update",
            example: "123",
            clean: spectral_1.util.types.toInt,
        }),
        email: (0, spectral_1.input)({
            label: "Email (optional)",
            type: "string",
            required: false,
            comments: "Update the email address",
        }),
        firstName: (0, spectral_1.input)({
            label: "First Name (optional)",
            type: "string",
            required: false,
            comments: "Update the first name",
        }),
        lastName: (0, spectral_1.input)({
            label: "Last Name (optional)",
            type: "string",
            required: false,
            comments: "Update the last name",
        }),
        admin: (0, spectral_1.input)({
            label: "Admin User (optional)",
            type: "boolean",
            required: false,
            comments: "Update admin privileges (requires admin)",
        }),
        language: (0, spectral_1.input)({
            label: "Language (optional)",
            type: "string",
            required: false,
            comments: "Update preferred language (ISO 639-1 code)",
            example: "en",
        }),
        status: (0, spectral_1.input)({
            label: "Status (optional)",
            type: "string",
            required: false,
            comments: "Update user status: active, locked, invited, or registered (requires admin)",
        }),
    },
    perform: async (context, { connection, userId, email, firstName, lastName, admin, language, status }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const updateData = {};
            if (email !== undefined) {
                updateData.email = email;
            }
            if (firstName !== undefined) {
                updateData.firstName = firstName;
            }
            if (lastName !== undefined) {
                updateData.lastName = lastName;
            }
            if (admin !== undefined) {
                updateData.admin = Boolean(admin);
            }
            if (language !== undefined) {
                updateData.language = language;
            }
            if (status !== undefined) {
                updateData.status = status;
            }
            const response = await client.patch(`/users/${userId}`, updateData);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully updated user", {
                userId,
                login: parsedResponse.data.login,
                name: parsedResponse.data.name,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Update User ${userId}`);
        }
    },
});
//# sourceMappingURL=users.js.map