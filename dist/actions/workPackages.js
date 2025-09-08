"use strict";
// OpenProject Work Package Actions
// Implements CRUD operations for work packages
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteWorkPackage = exports.updateWorkPackage = exports.createWorkPackageInProject = exports.createWorkPackage = exports.getWorkPackage = exports.listWorkPackages = void 0;
const spectral_1 = require("@prismatic-io/spectral");
const client_1 = require("../client");
const util_1 = require("../util");
/**
 * List Work Packages action
 * Retrieves a paginated list of work packages with optional filtering
 */
exports.listWorkPackages = (0, spectral_1.action)({
    display: {
        label: "List Work Packages",
        description: "Retrieve a list of work packages from OpenProject with optional filtering and pagination",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        project: (0, spectral_1.input)({
            label: "Project (optional)",
            type: "string",
            required: false,
            comments: "Filter by project ID or identifier. Leave empty to get work packages from all projects.",
            example: "123",
        }),
        status: (0, spectral_1.input)({
            label: "Status (optional)",
            type: "string",
            required: false,
            comments: "Filter by status name or ID",
            example: "New",
        }),
        type: (0, spectral_1.input)({
            label: "Type (optional)",
            type: "string",
            required: false,
            comments: "Filter by work package type name or ID",
            example: "Task",
        }),
        assignee: (0, spectral_1.input)({
            label: "Assignee (optional)",
            type: "string",
            required: false,
            comments: "Filter by assignee user ID or login",
            example: "user123",
        }),
        subject: (0, spectral_1.input)({
            label: "Subject (optional)",
            type: "string",
            required: false,
            comments: "Filter by subject text (partial match)",
            example: "Fix bug",
        }),
        pageSize: (0, spectral_1.input)({
            label: "Page Size",
            type: "string",
            required: false,
            default: "20",
            comments: "Number of work packages to return per page (max 100)",
            clean: spectral_1.util.types.toInt,
        }),
        offset: (0, spectral_1.input)({
            label: "Offset",
            type: "string",
            required: false,
            default: "0",
            comments: "Number of work packages to skip (for pagination)",
            clean: spectral_1.util.types.toInt,
        }),
        sortBy: (0, spectral_1.input)({
            label: "Sort By (optional)",
            type: "string",
            required: false,
            comments: "Sort field and direction (e.g., 'id:desc', 'subject:asc', 'updatedAt:desc')",
            example: "updatedAt:desc",
        }),
    },
    perform: async (context, { connection, project, status, type, assignee, subject, pageSize, offset, sortBy, }) => {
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
            if (project) {
                filters.push(`project=(id,'${project}')`);
            }
            if (status) {
                filters.push(`status=(name,'${status}')`);
            }
            if (type) {
                filters.push(`type=(name,'${type}')`);
            }
            if (assignee) {
                filters.push(`assignee=(login,'${assignee}')`);
            }
            if (subject) {
                filters.push(`subject=(**,'${subject}'**)`);
            }
            if (filters.length > 0) {
                queryParams.filters = JSON.stringify(filters);
            }
            const url = (0, util_1.buildApiUrl)("/work_packages", queryParams, baseUrl);
            const response = await client.get(url);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully retrieved work packages", {
                total: parsedResponse.meta?.total,
                count: parsedResponse.meta?.count,
                pageSize: parsedResponse.meta?.pageSize,
                offset: parsedResponse.meta?.offset,
            });
            return {
                data: {
                    workPackages: parsedResponse.embedded?.elements || [],
                    pagination: parsedResponse.meta,
                    links: parsedResponse.links,
                },
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "List Work Packages");
        }
    },
});
/**
 * Get Work Package action
 * Retrieves a single work package by ID
 */
exports.getWorkPackage = (0, spectral_1.action)({
    display: {
        label: "Get Work Package",
        description: "Retrieve a single work package by its ID",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        workPackageId: (0, spectral_1.input)({
            label: "Work Package ID",
            type: "string",
            required: true,
            comments: "The ID of the work package to retrieve",
            example: "123",
            clean: spectral_1.util.types.toInt,
        }),
    },
    perform: async (context, { connection, workPackageId }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const response = await client.get(`/work_packages/${workPackageId}`);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully retrieved work package", {
                workPackageId,
                subject: parsedResponse.data.subject,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Get Work Package ${workPackageId}`);
        }
    },
});
/**
 * Create Work Package action
 * Creates a new work package using raw request body
 */
exports.createWorkPackage = (0, spectral_1.action)({
    display: {
        label: "Create Work Package",
        description: "Create a new work package in OpenProject using a raw request body (POST /work_packages)",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        requestBody: (0, spectral_1.input)({
            label: "Work Package Request Body",
            type: "text",
            required: true,
            comments: "Complete work package data in JSON format. Must include subject, project, and type links.",
            placeholder: JSON.stringify({
                subject: "Fix navigation bug",
                description: {
                    raw: "The navigation menu is not working properly on mobile devices",
                    format: "markdown"
                },
                _links: {
                    project: { href: "/api/v3/projects/123" },
                    type: { href: "/api/v3/types/1" },
                    status: { href: "/api/v3/statuses/1" },
                    priority: { href: "/api/v3/priorities/2" },
                    assignee: { href: "/api/v3/users/42" }
                },
                startDate: "2024-01-15",
                dueDate: "2024-01-30",
                estimatedTime: "PT8H"
            }, null, 2),
            example: JSON.stringify({
                subject: "Example work package",
                _links: {
                    project: { href: "/api/v3/projects/123" },
                    type: { href: "/api/v3/types/1" }
                }
            }, null, 2),
        }),
    },
    perform: async (context, { connection, requestBody, }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            // Parse the request body JSON
            let workPackageData;
            try {
                workPackageData = JSON.parse(requestBody);
            }
            catch (parseError) {
                throw new Error(`Invalid JSON in request body: ${parseError instanceof Error ? parseError.message : 'Unknown parsing error'}`);
            }
            // Validate required fields
            if (!workPackageData.subject) {
                throw new Error("Request body must include 'subject' field");
            }
            if (!workPackageData._links?.project?.href) {
                throw new Error("Request body must include '_links.project.href' field");
            }
            if (!workPackageData._links?.type?.href) {
                throw new Error("Request body must include '_links.type.href' field");
            }
            // Make the API call
            const response = await client.post("/work_packages", workPackageData);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            // Extract project ID from the links for logging
            const projectHref = workPackageData._links.project.href;
            const projectId = projectHref.split('/').pop();
            context.logger.info("Successfully created work package", {
                workPackageId: parsedResponse.data.id,
                subject: parsedResponse.data.subject,
                projectId,
                endpoint: "POST /work_packages",
                requestBodySize: requestBody.length,
            });
            return {
                data: {
                    ...parsedResponse.data,
                    requestMetadata: {
                        endpoint: "POST /work_packages",
                        requestBodyUsed: true,
                        parsedFields: {
                            subject: workPackageData.subject,
                            hasDescription: !!workPackageData.description,
                            hasLinks: !!workPackageData._links,
                            linkCount: Object.keys(workPackageData._links || {}).length,
                        },
                    },
                },
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "Create Work Package");
        }
    },
});
/**
 * Create Work Package in Project action
 * Creates a new work package using the project-scoped endpoint
 */
exports.createWorkPackageInProject = (0, spectral_1.action)({
    display: {
        label: "Create Work Package in Project",
        description: "Create a new work package in a specific project using the project-scoped endpoint (POST /projects/{projectId}/work_packages)",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        projectId: (0, spectral_1.input)({
            label: "Project ID",
            type: "string",
            required: true,
            comments: "The ID of the project where the work package will be created",
            example: "123",
            clean: spectral_1.util.types.toInt,
        }),
        typeId: (0, spectral_1.input)({
            label: "Type ID",
            type: "string",
            required: true,
            comments: "The ID of the work package type",
            example: "1",
            clean: spectral_1.util.types.toInt,
        }),
        subject: (0, spectral_1.input)({
            label: "Subject",
            type: "string",
            required: true,
            comments: "The subject/title of the work package",
            example: "Fix login bug",
        }),
        description: (0, spectral_1.input)({
            label: "Description (optional)",
            type: "text",
            required: false,
            comments: "Detailed description of the work package (supports Markdown)",
        }),
        statusId: (0, spectral_1.input)({
            label: "Status ID (optional)",
            type: "string",
            required: false,
            comments: "The ID of the status. If not provided, default status will be used",
            example: "1",
            clean: spectral_1.util.types.toInt,
        }),
        priorityId: (0, spectral_1.input)({
            label: "Priority ID (optional)",
            type: "string",
            required: false,
            comments: "The ID of the priority. If not provided, default priority will be used",
            example: "2",
            clean: spectral_1.util.types.toInt,
        }),
        assigneeId: (0, spectral_1.input)({
            label: "Assignee ID (optional)",
            type: "string",
            required: false,
            comments: "The ID of the user to assign this work package to",
            example: "42",
            clean: spectral_1.util.types.toInt,
        }),
        startDate: (0, spectral_1.input)({
            label: "Start Date (optional)",
            type: "string",
            required: false,
            comments: "Start date in YYYY-MM-DD format",
            example: "2024-01-15",
        }),
        dueDate: (0, spectral_1.input)({
            label: "Due Date (optional)",
            type: "string",
            required: false,
            comments: "Due date in YYYY-MM-DD format",
            example: "2024-01-30",
        }),
        estimatedTime: (0, spectral_1.input)({
            label: "Estimated Time (optional)",
            type: "string",
            required: false,
            comments: "Estimated time in ISO 8601 duration format (e.g., 'PT8H' for 8 hours)",
            example: "PT8H",
        }),
    },
    perform: async (context, { connection, projectId, typeId, subject, description, statusId, priorityId, assigneeId, startDate, dueDate, estimatedTime, }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            // Build work package data - no need for project link since it's in the URL
            const workPackageData = {
                subject: subject,
                _links: {
                    type: { href: `/api/v3/types/${typeId}` },
                },
            };
            if (description) {
                workPackageData.description = {
                    raw: description,
                    format: "markdown",
                };
            }
            if (statusId) {
                workPackageData._links.status = {
                    href: `/api/v3/statuses/${statusId}`,
                };
            }
            if (priorityId) {
                workPackageData._links.priority = {
                    href: `/api/v3/priorities/${priorityId}`,
                };
            }
            if (assigneeId) {
                workPackageData._links.assignee = {
                    href: `/api/v3/users/${assigneeId}`,
                };
            }
            if (startDate) {
                workPackageData.startDate = startDate;
            }
            if (dueDate) {
                workPackageData.dueDate = dueDate;
            }
            if (estimatedTime) {
                workPackageData.estimatedTime = estimatedTime;
            }
            // Use project-scoped endpoint: POST /projects/{projectId}/work_packages
            const response = await client.post(`/projects/${projectId}/work_packages`, workPackageData);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully created work package in project", {
                workPackageId: parsedResponse.data.id,
                subject: parsedResponse.data.subject,
                projectId,
                endpoint: `POST /projects/${projectId}/work_packages`,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, "Create Work Package in Project");
        }
    },
});
/**
 * Update Work Package action
 * Updates an existing work package
 */
exports.updateWorkPackage = (0, spectral_1.action)({
    display: {
        label: "Update Work Package",
        description: "Update an existing work package in OpenProject",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        workPackageId: (0, spectral_1.input)({
            label: "Work Package ID",
            type: "string",
            required: true,
            comments: "The ID of the work package to update",
            example: "123",
            clean: spectral_1.util.types.toInt,
        }),
        lockVersion: (0, spectral_1.input)({
            label: "Lock Version",
            type: "string",
            required: true,
            comments: "The current lock version of the work package (used for optimistic locking)",
            example: "5",
            clean: spectral_1.util.types.toInt,
        }),
        subject: (0, spectral_1.input)({
            label: "Subject (optional)",
            type: "string",
            required: false,
            comments: "Update the subject/title of the work package",
        }),
        description: (0, spectral_1.input)({
            label: "Description (optional)",
            type: "text",
            required: false,
            comments: "Update the description of the work package (supports Markdown)",
        }),
        statusId: (0, spectral_1.input)({
            label: "Status ID (optional)",
            type: "string",
            required: false,
            comments: "Update the status ID",
            clean: spectral_1.util.types.toInt,
        }),
        priorityId: (0, spectral_1.input)({
            label: "Priority ID (optional)",
            type: "string",
            required: false,
            comments: "Update the priority ID",
            clean: spectral_1.util.types.toInt,
        }),
        assigneeId: (0, spectral_1.input)({
            label: "Assignee ID (optional)",
            type: "string",
            required: false,
            comments: "Update the assignee user ID (use 'null' to unassign)",
        }),
        percentageDone: (0, spectral_1.input)({
            label: "Percentage Done (optional)",
            type: "string",
            required: false,
            comments: "Update the completion percentage (0-100)",
            clean: spectral_1.util.types.toInt,
        }),
        startDate: (0, spectral_1.input)({
            label: "Start Date (optional)",
            type: "string",
            required: false,
            comments: "Update start date in YYYY-MM-DD format (use 'null' to clear)",
        }),
        dueDate: (0, spectral_1.input)({
            label: "Due Date (optional)",
            type: "string",
            required: false,
            comments: "Update due date in YYYY-MM-DD format (use 'null' to clear)",
        }),
        estimatedTime: (0, spectral_1.input)({
            label: "Estimated Time (optional)",
            type: "string",
            required: false,
            comments: "Update estimated time in ISO 8601 duration format (use 'null' to clear)",
        }),
    },
    perform: async (context, { connection, workPackageId, lockVersion, subject, description, statusId, priorityId, assigneeId, percentageDone, startDate, dueDate, estimatedTime, }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            const updateData = {
                lockVersion,
            };
            if (subject !== undefined) {
                updateData.subject = subject;
            }
            if (description !== undefined) {
                updateData.description = {
                    raw: description,
                    format: "markdown",
                };
            }
            if (percentageDone !== undefined) {
                updateData.percentageDone = percentageDone;
            }
            if (startDate !== undefined) {
                updateData.startDate =
                    startDate === "null" ? null : startDate;
            }
            if (dueDate !== undefined) {
                updateData.dueDate = dueDate === "null" ? null : dueDate;
            }
            if (estimatedTime !== undefined) {
                updateData.estimatedTime =
                    estimatedTime === "null" ? null : estimatedTime;
            }
            // Handle _links updates
            if (statusId || priorityId || assigneeId !== undefined) {
                updateData._links = {};
                if (statusId) {
                    updateData._links.status = { href: `/api/v3/statuses/${statusId}` };
                }
                if (priorityId) {
                    updateData._links.priority = {
                        href: `/api/v3/priorities/${priorityId}`,
                    };
                }
                if (assigneeId !== undefined) {
                    updateData._links.assignee =
                        assigneeId === "null"
                            ? null
                            : { href: `/api/v3/users/${assigneeId}` };
                }
            }
            const response = await client.patch(`/work_packages/${workPackageId}`, updateData);
            const parsedResponse = (0, util_1.parseHalJsonResponse)(response.data);
            context.logger.info("Successfully updated work package", {
                workPackageId,
                subject: parsedResponse.data.subject,
                lockVersion: parsedResponse.data.lockVersion,
            });
            return {
                data: parsedResponse.data,
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Update Work Package ${workPackageId}`);
        }
    },
});
/**
 * Delete Work Package action
 * Deletes a work package by ID
 */
exports.deleteWorkPackage = (0, spectral_1.action)({
    display: {
        label: "Delete Work Package",
        description: "Delete a work package from OpenProject",
    },
    inputs: {
        connection: (0, spectral_1.input)({
            label: "Connection",
            type: "connection",
            required: true,
        }),
        workPackageId: (0, spectral_1.input)({
            label: "Work Package ID",
            type: "string",
            required: true,
            comments: "The ID of the work package to delete",
            example: "123",
            clean: spectral_1.util.types.toInt,
        }),
    },
    perform: async (context, { connection, workPackageId }) => {
        try {
            const client = await (0, client_1.createOpenProjectClient)(connection);
            await client.delete(`/work_packages/${workPackageId}`);
            context.logger.info("Successfully deleted work package", {
                workPackageId,
            });
            return {
                data: {
                    id: workPackageId,
                    deleted: true,
                    message: `Work package ${workPackageId} has been successfully deleted`,
                },
            };
        }
        catch (error) {
            (0, util_1.handleOpenProjectError)(error, context.logger, `Delete Work Package ${workPackageId}`);
        }
    },
});
//# sourceMappingURL=workPackages.js.map