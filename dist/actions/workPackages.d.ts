/**
 * List Work Packages action
 * Retrieves a paginated list of work packages with optional filtering
 */
export declare const listWorkPackages: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    project: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    status: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    type: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    assignee: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    subject: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    pageSize: {
        label: string;
        type: "string";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    offset: {
        label: string;
        type: "string";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    sortBy: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Get Work Package action
 * Retrieves a single work package by ID
 */
export declare const getWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    workPackageId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Create Work Package action
 * Creates a new work package using raw request body
 */
export declare const createWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    requestBody: {
        label: string;
        type: "text";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Create Work Package in Project action
 * Creates a new work package using the project-scoped endpoint
 */
export declare const createWorkPackageInProject: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    projectId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    typeId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    subject: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
    };
    description: {
        label: string;
        type: "text";
        required: false;
        comments: string;
    };
    statusId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    priorityId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    assigneeId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    startDate: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    dueDate: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    estimatedTime: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Update Work Package action
 * Updates an existing work package
 */
export declare const updateWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    workPackageId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    lockVersion: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    subject: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    description: {
        label: string;
        type: "text";
        required: false;
        comments: string;
    };
    statusId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    priorityId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    assigneeId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    percentageDone: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    startDate: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    dueDate: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    estimatedTime: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Delete Work Package action
 * Deletes a work package by ID
 */
export declare const deleteWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    workPackageId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
//# sourceMappingURL=workPackages.d.ts.map