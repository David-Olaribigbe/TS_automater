/**
 * List Projects action
 * Retrieves a paginated list of projects with optional filtering
 */
export declare const listProjects: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    active: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
    };
    public: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
    };
    name: {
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
 * Get Project action
 * Retrieves a single project by ID or identifier
 */
export declare const getProject: import("@prismatic-io/spectral").ActionDefinition<{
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
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Create Project action
 * Creates a new project
 */
export declare const createProject: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    identifier: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
    };
    name: {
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
    homepage: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    public: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
    };
    active: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
    };
    parentProjectId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Update Project action
 * Updates an existing project
 */
export declare const updateProject: import("@prismatic-io/spectral").ActionDefinition<{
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
    };
    name: {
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
    homepage: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    public: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
    };
    active: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
    };
    statusExplanation: {
        label: string;
        type: "text";
        required: false;
        comments: string;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
//# sourceMappingURL=projects.d.ts.map