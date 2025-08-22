/**
 * OpenProject API Base Response Structure (HAL+JSON)
 */
export interface OpenProjectBaseResponse {
    _type: string;
    _links: {
        self: {
            href: string;
            title?: string;
        };
        [key: string]: {
            href: string;
            title?: string;
            method?: string;
        };
    };
    _embedded?: Record<string, any>;
}
/**
 * Pagination metadata for OpenProject API responses
 */
export interface OpenProjectPaginationMeta {
    total: number;
    count: number;
    pageSize: number;
    offset: number;
}
/**
 * OpenProject Collection Response
 */
export interface OpenProjectCollection<T = any> extends OpenProjectBaseResponse {
    _type: "Collection";
    total: number;
    count: number;
    pageSize: number;
    offset: number;
    _embedded: {
        elements: T[];
    };
}
/**
 * Work Package Priority
 */
export interface Priority extends OpenProjectBaseResponse {
    _type: "Priority";
    id: number;
    name: string;
    position: number;
    isDefault: boolean;
    isActive: boolean;
}
/**
 * Work Package Status
 */
export interface Status extends OpenProjectBaseResponse {
    _type: "Status";
    id: number;
    name: string;
    isClosed: boolean;
    color: string;
    isDefault: boolean;
    isReadonly: boolean;
    position: number;
}
/**
 * Work Package Type
 */
export interface Type extends OpenProjectBaseResponse {
    _type: "Type";
    id: number;
    name: string;
    color: string;
    position: number;
    isDefault: boolean;
    isMilestone: boolean;
}
/**
 * User resource
 */
export interface User extends OpenProjectBaseResponse {
    _type: "User";
    id: number;
    login: string;
    firstName: string;
    lastName: string;
    name: string;
    email: string;
    admin: boolean;
    avatar: string;
    status: "active" | "locked" | "invited" | "registered";
    language: string;
    identityUrl?: string;
    createdAt: string;
    updatedAt: string;
}
/**
 * Project resource
 */
export interface Project extends OpenProjectBaseResponse {
    _type: "Project";
    id: number;
    identifier: string;
    name: string;
    description?: {
        format: "markdown" | "plain";
        raw: string;
        html: string;
    };
    homepage?: string;
    public: boolean;
    active: boolean;
    statusExplanation?: {
        format: "markdown" | "plain";
        raw: string;
        html: string;
    };
    createdAt: string;
    updatedAt: string;
}
/**
 * Work Package resource
 */
export interface WorkPackage extends OpenProjectBaseResponse {
    _type: "WorkPackage";
    id: number;
    lockVersion: number;
    subject: string;
    description?: {
        format: "markdown" | "plain";
        raw: string;
        html: string;
    };
    scheduleManually: boolean;
    startDate?: string;
    dueDate?: string;
    estimatedTime?: string;
    spentTime?: string;
    percentageDone: number;
    createdAt: string;
    updatedAt: string;
    _links: OpenProjectBaseResponse["_links"] & {
        project: {
            href: string;
            title: string;
        };
        type: {
            href: string;
            title: string;
        };
        status: {
            href: string;
            title: string;
        };
        priority: {
            href: string;
            title: string;
        };
        assignee?: {
            href: string;
            title: string;
        };
        responsible?: {
            href: string;
            title: string;
        };
        author: {
            href: string;
            title: string;
        };
        parent?: {
            href: string;
            title: string;
        };
        children?: {
            href: string;
            title: string;
        };
        category?: {
            href: string;
            title: string;
        };
        version?: {
            href: string;
            title: string;
        };
    };
}
/**
 * Time Entry resource
 */
export interface TimeEntry extends OpenProjectBaseResponse {
    _type: "TimeEntry";
    id: number;
    comment?: {
        format: "markdown" | "plain";
        raw: string;
        html: string;
    };
    spentOn: string;
    hours: string;
    createdAt: string;
    updatedAt: string;
    _links: OpenProjectBaseResponse["_links"] & {
        project: {
            href: string;
            title: string;
        };
        workPackage?: {
            href: string;
            title: string;
        };
        user: {
            href: string;
            title: string;
        };
        activity: {
            href: string;
            title: string;
        };
    };
}
/**
 * Time Entry Activity
 */
export interface TimeEntryActivity extends OpenProjectBaseResponse {
    _type: "TimeEntriesActivity";
    id: number;
    name: string;
    position: number;
    isDefault: boolean;
}
/**
 * Activity (journal entry)
 */
export interface Activity extends OpenProjectBaseResponse {
    _type: "Activity";
    id: number;
    version: number;
    comment?: {
        format: "markdown" | "plain";
        raw: string;
        html: string;
    };
    details: {
        format: "markdown" | "plain";
        raw: string;
        html: string;
    }[];
    createdAt: string;
    _links: OpenProjectBaseResponse["_links"] & {
        workPackage: {
            href: string;
            title: string;
        };
        user: {
            href: string;
            title: string;
        };
    };
}
/**
 * Project Membership
 */
export interface Membership extends OpenProjectBaseResponse {
    _type: "Membership";
    id: number;
    createdAt: string;
    updatedAt: string;
    _links: OpenProjectBaseResponse["_links"] & {
        project: {
            href: string;
            title: string;
        };
        principal: {
            href: string;
            title: string;
        };
        roles: {
            href: string;
            title: string;
        }[];
    };
}
/**
 * Role
 */
export interface Role extends OpenProjectBaseResponse {
    _type: "Role";
    id: number;
    name: string;
    assignable: boolean;
    builtin: number;
    permissions: string[];
}
/**
 * Version (Release)
 */
export interface Version extends OpenProjectBaseResponse {
    _type: "Version";
    id: number;
    name: string;
    description?: {
        format: "markdown" | "plain";
        raw: string;
        html: string;
    };
    startDate?: string;
    endDate?: string;
    status: "open" | "locked" | "closed";
    sharing: "none" | "descendants" | "hierarchy" | "tree" | "system";
    createdAt: string;
    updatedAt: string;
    _links: OpenProjectBaseResponse["_links"] & {
        project: {
            href: string;
            title: string;
        };
    };
}
/**
 * Category
 */
export interface Category extends OpenProjectBaseResponse {
    _type: "Category";
    id: number;
    name: string;
    _links: OpenProjectBaseResponse["_links"] & {
        project: {
            href: string;
            title: string;
        };
        defaultAssignee?: {
            href: string;
            title: string;
        };
    };
}
/**
 * Custom Field
 */
export interface CustomField extends OpenProjectBaseResponse {
    _type: "CustomField";
    id: number;
    name: string;
    fieldFormat: "text" | "longtext" | "int" | "float" | "date" | "bool" | "list" | "user" | "version";
    regexp?: string;
    minLength?: number;
    maxLength?: number;
    isRequired: boolean;
    isFilter: boolean;
    searchable: boolean;
    multiple: boolean;
    defaultValue?: any;
    visible: boolean;
    _links: OpenProjectBaseResponse["_links"] & {
        allowedValues?: {
            href: string;
        };
    };
}
/**
 * Attachment
 */
export interface Attachment extends OpenProjectBaseResponse {
    _type: "Attachment";
    id: number;
    fileName: string;
    fileSize: number;
    description?: string;
    contentType: string;
    digest: {
        algorithm: string;
        hash: string;
    };
    createdAt: string;
    _links: OpenProjectBaseResponse["_links"] & {
        author: {
            href: string;
            title: string;
        };
        container: {
            href: string;
            title: string;
        };
        downloadLocation: {
            href: string;
        };
    };
}
/**
 * Root API resource
 */
export interface Root extends OpenProjectBaseResponse {
    _type: "Root";
    instanceName: string;
    coreVersion: string;
    _links: OpenProjectBaseResponse["_links"] & {
        configuration: {
            href: string;
        };
        user: {
            href: string;
        };
        userPreferences: {
            href: string;
        };
        projects: {
            href: string;
        };
        workPackages: {
            href: string;
        };
        timeEntries: {
            href: string;
        };
        users: {
            href: string;
        };
        groups: {
            href: string;
        };
        activities: {
            href: string;
        };
        categories: {
            href: string;
        };
        versions: {
            href: string;
        };
        memberships: {
            href: string;
        };
        roles: {
            href: string;
        };
        priorities: {
            href: string;
        };
        statuses: {
            href: string;
        };
        types: {
            href: string;
        };
    };
}
/**
 * Configuration resource
 */
export interface Configuration extends OpenProjectBaseResponse {
    _type: "Configuration";
    maximumAttachmentFileSize: number;
    perPageOptions: number[];
}
/**
 * Group resource
 */
export interface Group extends OpenProjectBaseResponse {
    _type: "Group";
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
    _links: OpenProjectBaseResponse["_links"] & {
        members: {
            href: string;
        };
        memberships: {
            href: string;
        };
    };
}
/**
 * Input for creating a work package
 */
export interface CreateWorkPackageInput {
    subject: string;
    description?: {
        raw: string;
        format?: "markdown" | "plain";
    };
    startDate?: string;
    dueDate?: string;
    estimatedTime?: string;
    scheduleManually?: boolean;
    _links: {
        project: {
            href: string;
        };
        type: {
            href: string;
        };
        status?: {
            href: string;
        };
        priority?: {
            href: string;
        };
        assignee?: {
            href: string;
        };
        responsible?: {
            href: string;
        };
        parent?: {
            href: string;
        };
        category?: {
            href: string;
        };
        version?: {
            href: string;
        };
    };
}
/**
 * Input for updating a work package
 */
export interface UpdateWorkPackageInput {
    lockVersion: number;
    subject?: string;
    description?: {
        raw: string;
        format?: "markdown" | "plain";
    };
    startDate?: string | null;
    dueDate?: string | null;
    estimatedTime?: string | null;
    percentageDone?: number;
    scheduleManually?: boolean;
    _links?: {
        status?: {
            href: string;
        };
        priority?: {
            href: string;
        };
        assignee?: {
            href: string;
        } | null;
        responsible?: {
            href: string;
        } | null;
        parent?: {
            href: string;
        } | null;
        category?: {
            href: string;
        } | null;
        version?: {
            href: string;
        } | null;
    };
}
/**
 * Input for creating a project
 */
export interface CreateProjectInput {
    identifier: string;
    name: string;
    description?: {
        raw: string;
        format?: "markdown" | "plain";
    };
    homepage?: string;
    public?: boolean;
    active?: boolean;
    statusExplanation?: {
        raw: string;
        format?: "markdown" | "plain";
    };
    _links?: {
        parent?: {
            href: string;
        };
    };
}
/**
 * Input for creating a time entry
 */
export interface CreateTimeEntryInput {
    hours: string;
    spentOn: string;
    comment?: {
        raw: string;
        format?: "markdown" | "plain";
    };
    _links: {
        project: {
            href: string;
        };
        workPackage?: {
            href: string;
        };
        activity: {
            href: string;
        };
    };
}
/**
 * Common filter and query parameters
 */
export interface OpenProjectFilters {
    pageSize?: number;
    offset?: number;
    sortBy?: string;
    filters?: string;
    select?: string;
}
/**
 * Work package specific filters
 */
export interface WorkPackageFilters extends OpenProjectFilters {
    project?: string;
    type?: string;
    status?: string;
    priority?: string;
    assignee?: string;
    author?: string;
    responsible?: string;
    subject?: string;
    startDate?: string;
    dueDate?: string;
    createdAt?: string;
    updatedAt?: string;
}
/**
 * Time entry specific filters
 */
export interface TimeEntryFilters extends OpenProjectFilters {
    project?: string;
    workPackage?: string;
    user?: string;
    activity?: string;
    spentOn?: string;
}
/**
 * User specific filters
 */
export interface UserFilters extends OpenProjectFilters {
    status?: "active" | "locked" | "invited" | "registered";
    name?: string;
    login?: string;
    group?: string;
}
//# sourceMappingURL=index.d.ts.map