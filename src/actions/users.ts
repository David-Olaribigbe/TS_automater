// OpenProject User Actions
// Implements CRUD operations for users

import { action, input, util } from "@prismatic-io/spectral";
import { createOpenProjectClient } from "../client";
import {
  handleOpenProjectError,
  parseHalJsonResponse,
  buildApiUrl,
} from "../util";
import { User, OpenProjectCollection, UserFilters } from "../types";

/**
 * List Users action
 * Retrieves a paginated list of users with optional filtering
 */
export const listUsers = action({
  display: {
    label: "List Users",
    description:
      "Retrieve a list of users from OpenProject with optional filtering and pagination",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    status: input({
      label: "Status Filter (optional)",
      type: "string",
      required: false,
      comments: "Filter by user status: active, locked, invited, or registered",
      example: "active",
    }),
    name: input({
      label: "Name Filter (optional)",
      type: "string",
      required: false,
      comments: "Filter users by name (partial match)",
      example: "John",
    }),
    login: input({
      label: "Login Filter (optional)",
      type: "string",
      required: false,
      comments: "Filter users by login (partial match)",
      example: "john.doe",
    }),
    group: input({
      label: "Group (optional)",
      type: "string",
      required: false,
      comments: "Filter by group ID",
      example: "5",
    }),
    pageSize: input({
      label: "Page Size",
      type: "string",
      required: false,
      default: "20",
      comments: "Number of users to return per page (max 100)",
      clean: util.types.toInt,
    }),
    offset: input({
      label: "Offset",
      type: "string",
      required: false,
      default: "0",
      comments: "Number of users to skip (for pagination)",
      clean: util.types.toInt,
    }),
    sortBy: input({
      label: "Sort By (optional)",
      type: "string",
      required: false,
      comments:
        "Sort field and direction (e.g., 'name:asc', 'login:asc', 'createdAt:desc')",
      example: "name:asc",
    }),
  },
  perform: async (
    context,
    { connection, status, name, login, group, pageSize, offset, sortBy },
  ): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      // Build query parameters
      const queryParams: UserFilters = {
        pageSize: Math.min(pageSize || 20, 100), // Cap at 100
        offset: offset || 0,
      };

      if (sortBy) {
        queryParams.sortBy = sortBy as string;
      }

      // Build filters array for OpenProject API
      const filters: string[] = [];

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
      const endpoint = connection.fields.endpoint as string;
      const baseUrl = endpoint.endsWith("/api/v3")
        ? endpoint
        : `${endpoint.replace(/\/$/, "")}/api/v3`;

      const url = buildApiUrl("/users", queryParams, baseUrl);
      const response = await client.get(url);

      const parsedResponse = parseHalJsonResponse<OpenProjectCollection<User>>(
        response.data,
      );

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
    } catch (error) {
      handleOpenProjectError(error, context.logger, "List Users");
    }
  },
});

/**
 * Get User action
 * Retrieves a single user by ID
 */
export const getUser = action({
  display: {
    label: "Get User",
    description: "Retrieve a single user by their ID",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    userId: input({
      label: "User ID",
      type: "string",
      required: true,
      comments: "The ID of the user to retrieve",
      example: "123",
      clean: util.types.toInt,
    }),
  },
  perform: async (context, { connection, userId }): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      const response = await client.get(`/users/${userId}`);
      const parsedResponse = parseHalJsonResponse<User>(response.data);

      context.logger.info("Successfully retrieved user", {
        userId,
        name: parsedResponse.data.name,
        login: parsedResponse.data.login,
      });

      return {
        data: parsedResponse.data,
      };
    } catch (error) {
      handleOpenProjectError(error, context.logger, `Get User ${userId}`);
    }
  },
});

/**
 * Get Current User action
 * Retrieves the current authenticated user
 */
export const getCurrentUser = action({
  display: {
    label: "Get Current User",
    description: "Retrieve information about the current authenticated user",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
  },
  perform: async (context, { connection }): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      const response = await client.get("/users/me");
      const parsedResponse = parseHalJsonResponse<User>(response.data);

      context.logger.info("Successfully retrieved current user", {
        userId: parsedResponse.data.id,
        name: parsedResponse.data.name,
        login: parsedResponse.data.login,
      });

      return {
        data: parsedResponse.data,
      };
    } catch (error) {
      handleOpenProjectError(error, context.logger, "Get Current User");
    }
  },
});

/**
 * Create User action
 * Creates a new user (requires admin privileges)
 */
export const createUser = action({
  display: {
    label: "Create User",
    description: "Create a new user in OpenProject (requires admin privileges)",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    login: input({
      label: "Login",
      type: "string",
      required: true,
      comments: "Unique login name for the user",
      example: "john.doe",
    }),
    email: input({
      label: "Email",
      type: "string",
      required: true,
      comments: "Email address for the user",
      example: "john.doe@example.com",
    }),
    firstName: input({
      label: "First Name",
      type: "string",
      required: true,
      comments: "First name of the user",
      example: "John",
    }),
    lastName: input({
      label: "Last Name",
      type: "string",
      required: true,
      comments: "Last name of the user",
      example: "Doe",
    }),
    password: input({
      label: "Password (optional)",
      type: "password",
      required: false,
      comments:
        "Password for the user. If not provided, user will need to set password on first login",
    }),
    admin: input({
      label: "Admin User",
      type: "boolean",
      required: false,
      default: "false",
      comments: "Whether the user should have admin privileges",
    }),
    language: input({
      label: "Language (optional)",
      type: "string",
      required: false,
      default: "en",
      comments: "User's preferred language (ISO 639-1 code)",
      example: "en",
    }),
    status: input({
      label: "Status (optional)",
      type: "string",
      required: false,
      default: "active",
      comments: "User status: active, locked, invited, or registered",
      example: "active",
    }),
  },
  perform: async (
    context,
    {
      connection,
      login,
      email,
      firstName,
      lastName,
      password,
      admin,
      language,
      status,
    },
  ): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      const userData = {
        login: login as string,
        email: email as string,
        firstName: firstName as string,
        lastName: lastName as string,
        admin: Boolean(admin) || false,
        language: language || "en",
        status: status || "active",
      };

      if (password) {
        (userData as any).password = password;
      }

      const response = await client.post("/users", userData);
      const parsedResponse = parseHalJsonResponse<User>(response.data);

      context.logger.info("Successfully created user", {
        userId: parsedResponse.data.id,
        login: parsedResponse.data.login,
        name: parsedResponse.data.name,
      });

      return {
        data: parsedResponse.data,
      };
    } catch (error) {
      handleOpenProjectError(error, context.logger, "Create User");
    }
  },
});

/**
 * Update User action
 * Updates an existing user (requires admin privileges or user updating themselves)
 */
export const updateUser = action({
  display: {
    label: "Update User",
    description: "Update an existing user in OpenProject",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    userId: input({
      label: "User ID",
      type: "string",
      required: true,
      comments: "The ID of the user to update",
      example: "123",
      clean: util.types.toInt,
    }),
    email: input({
      label: "Email (optional)",
      type: "string",
      required: false,
      comments: "Update the email address",
    }),
    firstName: input({
      label: "First Name (optional)",
      type: "string",
      required: false,
      comments: "Update the first name",
    }),
    lastName: input({
      label: "Last Name (optional)",
      type: "string",
      required: false,
      comments: "Update the last name",
    }),
    admin: input({
      label: "Admin User (optional)",
      type: "boolean",
      required: false,
      comments: "Update admin privileges (requires admin)",
    }),
    language: input({
      label: "Language (optional)",
      type: "string",
      required: false,
      comments: "Update preferred language (ISO 639-1 code)",
      example: "en",
    }),
    status: input({
      label: "Status (optional)",
      type: "string",
      required: false,
      comments:
        "Update user status: active, locked, invited, or registered (requires admin)",
    }),
  },
  perform: async (
    context,
    { connection, userId, email, firstName, lastName, admin, language, status },
  ): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      const updateData: any = {};

      if (email !== undefined) {
        updateData.email = email as string;
      }

      if (firstName !== undefined) {
        updateData.firstName = firstName as string;
      }

      if (lastName !== undefined) {
        updateData.lastName = lastName as string;
      }

      if (admin !== undefined) {
        updateData.admin = Boolean(admin);
      }

      if (language !== undefined) {
        updateData.language = language as string;
      }

      if (status !== undefined) {
        updateData.status = status as string;
      }

      const response = await client.patch(`/users/${userId}`, updateData);
      const parsedResponse = parseHalJsonResponse<User>(response.data);

      context.logger.info("Successfully updated user", {
        userId,
        login: parsedResponse.data.login,
        name: parsedResponse.data.name,
      });

      return {
        data: parsedResponse.data,
      };
    } catch (error) {
      handleOpenProjectError(error, context.logger, `Update User ${userId}`);
    }
  },
});
