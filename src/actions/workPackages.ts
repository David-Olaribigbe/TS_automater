// OpenProject Work Package Actions
// Implements CRUD operations for work packages

import { action, input, util } from "@prismatic-io/spectral";
import { createOpenProjectClient } from "../client";
import {
  handleOpenProjectError,
  parseHalJsonResponse,
  buildApiUrl,
} from "../util";
import {
  WorkPackage,
  OpenProjectCollection,
  CreateWorkPackageInput,
  UpdateWorkPackageInput,
  WorkPackageFilters,
} from "../types";

/**
 * List Work Packages action
 * Retrieves a paginated list of work packages with optional filtering
 */
export const listWorkPackages = action({
  display: {
    label: "List Work Packages",
    description:
      "Retrieve a list of work packages from OpenProject with optional filtering and pagination",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    project: input({
      label: "Project (optional)",
      type: "string",
      required: false,
      comments:
        "Filter by project ID or identifier. Leave empty to get work packages from all projects.",
      example: "123",
    }),
    status: input({
      label: "Status (optional)",
      type: "string",
      required: false,
      comments: "Filter by status name or ID",
      example: "New",
    }),
    type: input({
      label: "Type (optional)",
      type: "string",
      required: false,
      comments: "Filter by work package type name or ID",
      example: "Task",
    }),
    assignee: input({
      label: "Assignee (optional)",
      type: "string",
      required: false,
      comments: "Filter by assignee user ID or login",
      example: "user123",
    }),
    subject: input({
      label: "Subject (optional)",
      type: "string",
      required: false,
      comments: "Filter by subject text (partial match)",
      example: "Fix bug",
    }),
    pageSize: input({
      label: "Page Size",
      type: "string",
      required: false,
      default: "20",
      comments: "Number of work packages to return per page (max 100)",
      clean: util.types.toInt,
    }),
    offset: input({
      label: "Offset",
      type: "string",
      required: false,
      default: "0",
      comments: "Number of work packages to skip (for pagination)",
      clean: util.types.toInt,
    }),
    sortBy: input({
      label: "Sort By (optional)",
      type: "string",
      required: false,
      comments:
        "Sort field and direction (e.g., 'id:desc', 'subject:asc', 'updatedAt:desc')",
      example: "updatedAt:desc",
    }),
  },
  perform: async (
    context,
    {
      connection,
      project,
      status,
      type,
      assignee,
      subject,
      pageSize,
      offset,
      sortBy,
    },
  ): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      // Get the base URL from the connection
      const endpoint = connection.fields.endpoint as string;
      const baseUrl = endpoint.endsWith("/api/v3")
        ? endpoint
        : `${endpoint.replace(/\/$/, "")}/api/v3`;

      // Build query parameters
      const queryParams: WorkPackageFilters = {
        pageSize: Math.min(pageSize || 20, 100), // Cap at 100
        offset: offset || 0,
      };

      if (sortBy) {
        queryParams.sortBy = sortBy as string;
      }

      // Build filters array for OpenProject API
      const filters: string[] = [];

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

      const url = buildApiUrl("/work_packages", queryParams, baseUrl);
      const response = await client.get(url);

      const parsedResponse = parseHalJsonResponse<
        OpenProjectCollection<WorkPackage>
      >(response.data);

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
    } catch (error) {
      handleOpenProjectError(error, context.logger, "List Work Packages");
    }
  },
});

/**
 * Get Work Package action
 * Retrieves a single work package by ID
 */
export const getWorkPackage = action({
  display: {
    label: "Get Work Package",
    description: "Retrieve a single work package by its ID",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    workPackageId: input({
      label: "Work Package ID",
      type: "string",
      required: true,
      comments: "The ID of the work package to retrieve",
      example: "123",
      clean: util.types.toInt,
    }),
  },
  perform: async (context, { connection, workPackageId }): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      const response = await client.get(`/work_packages/${workPackageId}`);
      const parsedResponse = parseHalJsonResponse<WorkPackage>(response.data);

      context.logger.info("Successfully retrieved work package", {
        workPackageId,
        subject: parsedResponse.data.subject,
      });

      return {
        data: parsedResponse.data,
      };
    } catch (error) {
      handleOpenProjectError(
        error,
        context.logger,
        `Get Work Package ${workPackageId}`,
      );
    }
  },
});

/**
 * Create Work Package action
 * Creates a new work package
 */
export const createWorkPackage = action({
  display: {
    label: "Create Work Package",
    description: "Create a new work package in OpenProject",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    projectId: input({
      label: "Project ID",
      type: "string",
      required: true,
      comments: "The ID of the project where the work package will be created",
      example: "123",
      clean: util.types.toInt,
    }),
    typeId: input({
      label: "Type ID",
      type: "string",
      required: true,
      comments: "The ID of the work package type",
      example: "1",
      clean: util.types.toInt,
    }),
    subject: input({
      label: "Subject",
      type: "string",
      required: true,
      comments: "The subject/title of the work package",
      example: "Fix login bug",
    }),
    description: input({
      label: "Description (optional)",
      type: "text",
      required: false,
      comments: "Detailed description of the work package (supports Markdown)",
    }),
    statusId: input({
      label: "Status ID (optional)",
      type: "string",
      required: false,
      comments:
        "The ID of the status. If not provided, default status will be used",
      example: "1",
      clean: util.types.toInt,
    }),
    priorityId: input({
      label: "Priority ID (optional)",
      type: "string",
      required: false,
      comments:
        "The ID of the priority. If not provided, default priority will be used",
      example: "2",
      clean: util.types.toInt,
    }),
    assigneeId: input({
      label: "Assignee ID (optional)",
      type: "string",
      required: false,
      comments: "The ID of the user to assign this work package to",
      example: "42",
      clean: util.types.toInt,
    }),
    startDate: input({
      label: "Start Date (optional)",
      type: "string",
      required: false,
      comments: "Start date in YYYY-MM-DD format",
      example: "2024-01-15",
    }),
    dueDate: input({
      label: "Due Date (optional)",
      type: "string",
      required: false,
      comments: "Due date in YYYY-MM-DD format",
      example: "2024-01-30",
    }),
    estimatedTime: input({
      label: "Estimated Time (optional)",
      type: "string",
      required: false,
      comments:
        "Estimated time in ISO 8601 duration format (e.g., 'PT8H' for 8 hours)",
      example: "PT8H",
    }),
  },
  perform: async (
    context,
    {
      connection,
      projectId,
      typeId,
      subject,
      description,
      statusId,
      priorityId,
      assigneeId,
      startDate,
      dueDate,
      estimatedTime,
    },
  ): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      const workPackageData: CreateWorkPackageInput = {
        subject: subject as string,
        _links: {
          project: { href: `/api/v3/projects/${projectId}` },
          type: { href: `/api/v3/types/${typeId}` },
        },
      };

      if (description) {
        workPackageData.description = {
          raw: description as string,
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
        workPackageData.startDate = startDate as string;
      }

      if (dueDate) {
        workPackageData.dueDate = dueDate as string;
      }

      if (estimatedTime) {
        workPackageData.estimatedTime = estimatedTime as string;
      }

      const response = await client.post("/work_packages", workPackageData);
      const parsedResponse = parseHalJsonResponse<WorkPackage>(response.data);

      context.logger.info("Successfully created work package", {
        workPackageId: parsedResponse.data.id,
        subject: parsedResponse.data.subject,
        projectId,
      });

      return {
        data: parsedResponse.data,
      };
    } catch (error) {
      handleOpenProjectError(error, context.logger, "Create Work Package");
    }
  },
});


/**
 * Update Work Package action
 * Updates an existing work package
 */
export const updateWorkPackage = action({
  display: {
    label: "Update Work Package",
    description: "Update an existing work package in OpenProject",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    workPackageId: input({
      label: "Work Package ID",
      type: "string",
      required: true,
      comments: "The ID of the work package to update",
      example: "123",
      clean: util.types.toInt,
    }),
    lockVersion: input({
      label: "Lock Version",
      type: "string",
      required: true,
      comments:
        "The current lock version of the work package (used for optimistic locking)",
      example: "5",
      clean: util.types.toInt,
    }),
    subject: input({
      label: "Subject (optional)",
      type: "string",
      required: false,
      comments: "Update the subject/title of the work package",
    }),
    description: input({
      label: "Description (optional)",
      type: "text",
      required: false,
      comments:
        "Update the description of the work package (supports Markdown)",
    }),
    statusId: input({
      label: "Status ID (optional)",
      type: "string",
      required: false,
      comments: "Update the status ID",
      clean: util.types.toInt,
    }),
    priorityId: input({
      label: "Priority ID (optional)",
      type: "string",
      required: false,
      comments: "Update the priority ID",
      clean: util.types.toInt,
    }),
    assigneeId: input({
      label: "Assignee ID (optional)",
      type: "string",
      required: false,
      comments: "Update the assignee user ID (use 'null' to unassign)",
    }),
    percentageDone: input({
      label: "Percentage Done (optional)",
      type: "string",
      required: false,
      comments: "Update the completion percentage (0-100)",
      clean: util.types.toInt,
    }),
    startDate: input({
      label: "Start Date (optional)",
      type: "string",
      required: false,
      comments: "Update start date in YYYY-MM-DD format (use 'null' to clear)",
    }),
    dueDate: input({
      label: "Due Date (optional)",
      type: "string",
      required: false,
      comments: "Update due date in YYYY-MM-DD format (use 'null' to clear)",
    }),
    estimatedTime: input({
      label: "Estimated Time (optional)",
      type: "string",
      required: false,
      comments:
        "Update estimated time in ISO 8601 duration format (use 'null' to clear)",
    }),
  },
  perform: async (
    context,
    {
      connection,
      workPackageId,
      lockVersion,
      subject,
      description,
      statusId,
      priorityId,
      assigneeId,
      percentageDone,
      startDate,
      dueDate,
      estimatedTime,
    },
  ): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

      const updateData: UpdateWorkPackageInput = {
        lockVersion,
      };

      if (subject !== undefined) {
        updateData.subject = subject as string;
      }

      if (description !== undefined) {
        updateData.description = {
          raw: description as string,
          format: "markdown",
        };
      }

      if (percentageDone !== undefined) {
        updateData.percentageDone = percentageDone;
      }

      if (startDate !== undefined) {
        updateData.startDate =
          startDate === "null" ? null : (startDate as string);
      }

      if (dueDate !== undefined) {
        updateData.dueDate = dueDate === "null" ? null : (dueDate as string);
      }

      if (estimatedTime !== undefined) {
        updateData.estimatedTime =
          estimatedTime === "null" ? null : (estimatedTime as string);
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

      const response = await client.patch(
        `/work_packages/${workPackageId}`,
        updateData,
      );
      const parsedResponse = parseHalJsonResponse<WorkPackage>(response.data);

      context.logger.info("Successfully updated work package", {
        workPackageId,
        subject: parsedResponse.data.subject,
        lockVersion: parsedResponse.data.lockVersion,
      });

      return {
        data: parsedResponse.data,
      };
    } catch (error) {
      handleOpenProjectError(
        error,
        context.logger,
        `Update Work Package ${workPackageId}`,
      );
    }
  },
});

/**
 * Delete Work Package action
 * Deletes a work package by ID
 */
export const deleteWorkPackage = action({
  display: {
    label: "Delete Work Package",
    description: "Delete a work package from OpenProject",
  },
  inputs: {
    connection: input({
      label: "Connection",
      type: "connection",
      required: true,
    }),
    workPackageId: input({
      label: "Work Package ID",
      type: "string",
      required: true,
      comments: "The ID of the work package to delete",
      example: "123",
      clean: util.types.toInt,
    }),
  },
  perform: async (context, { connection, workPackageId }): Promise<any> => {
    try {
      const client = await createOpenProjectClient(connection);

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
    } catch (error) {
      handleOpenProjectError(
        error,
        context.logger,
        `Delete Work Package ${workPackageId}`,
      );
    }
  },
});
