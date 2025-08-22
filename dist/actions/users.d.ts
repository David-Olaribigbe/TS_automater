/**
 * List Users action
 * Retrieves a paginated list of users with optional filtering
 */
export declare const listUsers: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    status: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    name: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    login: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
    };
    group: {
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
 * Get User action
 * Retrieves a single user by ID
 */
export declare const getUser: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    userId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Get Current User action
 * Retrieves the current authenticated user
 */
export declare const getCurrentUser: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Create User action
 * Creates a new user (requires admin privileges)
 */
export declare const createUser: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    login: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
    };
    email: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
    };
    firstName: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
    };
    lastName: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
    };
    password: {
        label: string;
        type: "password";
        required: false;
        comments: string;
    };
    admin: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
    };
    language: {
        label: string;
        type: "string";
        required: false;
        default: string;
        comments: string;
        example: string;
    };
    status: {
        label: string;
        type: "string";
        required: false;
        default: string;
        comments: string;
        example: string;
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
/**
 * Update User action
 * Updates an existing user (requires admin privileges or user updating themselves)
 */
export declare const updateUser: import("@prismatic-io/spectral").ActionDefinition<{
    connection: {
        label: string;
        type: "connection";
        required: true;
    };
    userId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
    };
    email: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    firstName: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    lastName: {
        label: string;
        type: "string";
        required: false;
        comments: string;
    };
    admin: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
    };
    language: {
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
    };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
//# sourceMappingURL=users.d.ts.map