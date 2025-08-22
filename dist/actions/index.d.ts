/**
 * Export all OpenProject actions
 */
export declare const actions: {
    listWorkPackages: import("@prismatic-io/spectral").ActionDefinition<{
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
    getWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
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
    createWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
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
    updateWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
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
    deleteWorkPackage: import("@prismatic-io/spectral").ActionDefinition<{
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
    listProjects: import("@prismatic-io/spectral").ActionDefinition<{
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
    getProject: import("@prismatic-io/spectral").ActionDefinition<{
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
    createProject: import("@prismatic-io/spectral").ActionDefinition<{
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
    updateProject: import("@prismatic-io/spectral").ActionDefinition<{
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
    listUsers: import("@prismatic-io/spectral").ActionDefinition<{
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
    getUser: import("@prismatic-io/spectral").ActionDefinition<{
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
    getCurrentUser: import("@prismatic-io/spectral").ActionDefinition<{
        connection: {
            label: string;
            type: "connection";
            required: true;
        };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
    createUser: import("@prismatic-io/spectral").ActionDefinition<{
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
    updateUser: import("@prismatic-io/spectral").ActionDefinition<{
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
};
//# sourceMappingURL=index.d.ts.map