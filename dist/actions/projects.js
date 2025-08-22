"use strict";
// OpenProject Project Actions
// Implements CRUD operations for projects
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProject = exports.createProject = exports.getProject = exports.listProjects = void 0;
const spectral_1 = require("@prismatic-io/spectral");
const client_1 = require("../client");
const util_1 = require("../util");
/**
 * List Projects action
 * Retrieves a paginated list of projects with optional filtering
 */
exports.listProjects = (0, spectral_1.action)({
    display: {
        label: "List Projects",
        description: "Retrieve a list of projects from OpenProject with optional filtering and pagination",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        active: (0, spectral_1.input)({
            label: "Active Only",
            type: "boolean",
            required: false,
            default: "true",
            comments: "Whether to return only active projects",
        }),
        public: (0, spectral_1.input)({
            label: "Public Only (optional)",
            type: "boolean",
            required: false,
            comments: "Filter by public/private projects",
        }),
        name: (0, spectral_1.input)({
            label: "Name Filter (optional)",
            type: "string",
            required: false,
            comments: "Filter projects by name (partial match)",
            example: "My Project",
        }),
        pageSize: (0, spectral_1.input)({
            label: "Page Size",
            type: "string",
            required: false,
            default: "20",
            comments: "Number of projects to return per page (max 100)",
            clean: spectral_1.util.types.toInt,
        }),
        offset: (0, spectral_1.input)({
            label: "Offset",
            type: "string",
            required: false,
            default: "0",
            comments: "Number of projects to skip (for pagination)",
            clean: spectral_1.util.types.toInt,
        }),
        sortBy: (0, spectral_1.input)({
            label: "Sort By (optional)",
            type: "string",
            required: false,
            comments: "Sort field and direction (e.g., 'name:asc', 'createdAt:desc')",
            example: "name:asc",
        }),
    },
    perform: async (context, { connection, active, public: isPublic, name, pageSize, offset, sortBy }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            // Get the base URL from the connection
            const endpoint = connection.fields.endpoint;
            const baseUrl = endpoint.endsWith("/api/v3")
                ? endpoint
                : `${endpoint.replace(/\/$/, "")}/api/v3`;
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
            if (active !== undefined) {
                filters.push(`active=(=${active})`);
            }
            if (isPublic !== undefined) {
                filters.push(`public=(=${isPublic})`);
            }
            if (name) {
                filters.push(`name=(**,'${name}'**)`);
            }
            if (filters.length > 0) {
                queryParams.filters = JSON.stringify(filters);
            }
            const url = (0, util_1.buildApiUrl)("/projects", queryParams, baseUrl);
            const response = await client.get(url);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully retrieved projects", {
                total: parsedResponse.meta?.total,
                count: parsedResponse.meta?.count,
                pageSize: parsedResponse.meta?.pageSize,
                offset: parsedResponse.meta?.offset,
            });
            return {
                data: {
                    projects: parsedResponse.embedded?.elements || [],
                    pagination: parsedResponse.meta,
                    links: parsedResponse.links,
                },
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "List Projects");
        }
    },
});
/**
 * Get Project action
 * Retrieves a single project by ID or identifier
 */
exports.getProject = (0, spectral_1.action)({
    display: {
        label: "Get Project",
        description: "Retrieve a single project by its ID or identifier",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        projectId: (0, spectral_1.input)({
            label: "Project ID or Identifier",
            type: "string",
            required: true,
            comments: "The ID or identifier of the project to retrieve",
            example: "123 or my-project",
        }),
    },
    perform: async (context, { connection, projectId }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const response = await client.get(`/projects/${projectId}`);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully retrieved project", {
                projectId,
                name: parsedResponse.data.name,
                identifier: parsedResponse.data.identifier,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Get Project ${projectId}`);
        }
    },
});
/**
 * Create Project action
 * Creates a new project
 */
exports.createProject = (0, spectral_1.action)({
    display: {
        label: "Create Project",
        description: "Create a new project in OpenProject",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        identifier: (0, spectral_1.input)({
            label: "Project Identifier",
            type: "string",
            required: true,
            comments: "Unique identifier for the project (lowercase, no spaces, used in URLs)",
            example: "my-new-project",
        }),
        name: (0, spectral_1.input)({
            label: "Project Name",
            type: "string",
            required: true,
            comments: "Display name of the project",
            example: "My New Project",
        }),
        description: (0, spectral_1.input)({
            label: "Description (optional)",
            type: "text",
            required: false,
            comments: "Project description (supports Markdown)",
        }),
        homepage: (0, spectral_1.input)({
            label: "Homepage URL (optional)",
            type: "string",
            required: false,
            comments: "Project homepage URL",
            example: "https://example.com/project",
        }),
        public: (0, spectral_1.input)({
            label: "Public Project",
            type: "boolean",
            required: false,
            default: "false",
            comments: "Whether the project should be public",
        }),
        active: (0, spectral_1.input)({
            label: "Active Project",
            type: "boolean",
            required: false,
            default: "true",
            comments: "Whether the project should be active",
        }),
        parentProjectId: (0, spectral_1.input)({
            label: "Parent Project ID (optional)",
            type: "string",
            required: false,
            comments: "ID of the parent project (for sub-projects)",
            clean: spectral_1.util.types.toInt,
        }),
    },
    perform: async (context, { connection, identifier, name, description, homepage, public: isPublic, active, parentProjectId, }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const projectData = {
                identifier: identifier,
                name: name,
                public: Boolean(isPublic),
                active: Boolean(active),
            };
            if (description) {
                projectData.description = {
                    raw: description,
                    format: "markdown",
                };
            }
            if (homepage) {
                projectData.homepage = homepage;
            }
            if (parentProjectId) {
                projectData._links = {
                    parent: { href: `/api/v3/projects/${parentProjectId}` },
                };
            }
            const response = await client.post("/projects", projectData);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully created project", {
                projectId: parsedResponse.data.id,
                identifier: parsedResponse.data.identifier,
                name: parsedResponse.data.name,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "Create Project");
        }
    },
});
/**
 * Update Project action
 * Updates an existing project
 */
exports.updateProject = (0, spectral_1.action)({
    display: {
        label: "Update Project",
        description: "Update an existing project in OpenProject",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        projectId: (0, spectral_1.input)({
            label: "Project ID or Identifier",
            type: "string",
            required: true,
            comments: "The ID or identifier of the project to update",
            example: "123 or my-project",
        }),
        name: (0, spectral_1.input)({
            label: "Project Name (optional)",
            type: "string",
            required: false,
            comments: "Update the display name of the project",
        }),
        description: (0, spectral_1.input)({
            label: "Description (optional)",
            type: "text",
            required: false,
            comments: "Update the project description (supports Markdown)",
        }),
        homepage: (0, spectral_1.input)({
            label: "Homepage URL (optional)",
            type: "string",
            required: false,
            comments: "Update the project homepage URL",
        }),
        public: (0, spectral_1.input)({
            label: "Public Project (optional)",
            type: "boolean",
            required: false,
            comments: "Update whether the project should be public",
        }),
        active: (0, spectral_1.input)({
            label: "Active Project (optional)",
            type: "boolean",
            required: false,
            comments: "Update whether the project should be active",
        }),
        statusExplanation: (0, spectral_1.input)({
            label: "Status Explanation (optional)",
            type: "text",
            required: false,
            comments: "Update the project status explanation (supports Markdown)",
        }),
    },
    perform: async (context, { connection, projectId, name, description, homepage, public: isPublic, active, statusExplanation, }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const updateData = {};
            if (name !== undefined) {
                updateData.name = name;
            }
            if (description !== undefined) {
                updateData.description = {
                    raw: description,
                    format: "markdown",
                };
            }
            if (homepage !== undefined) {
                updateData.homepage = homepage;
            }
            if (isPublic !== undefined) {
                updateData.public = Boolean(isPublic);
            }
            if (active !== undefined) {
                updateData.active = Boolean(active);
            }
            if (statusExplanation !== undefined) {
                updateData.statusExplanation = {
                    raw: statusExplanation,
                    format: "markdown",
                };
            }
            const response = await client.patch(`/projects/${projectId}`, updateData);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully updated project", {
                projectId,
                identifier: parsedResponse.data.identifier,
                name: parsedResponse.data.name,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Update Project ${projectId}`);
        }
    },
});
//# sourceMappingURL=projects.js.map