/**
 * Export OpenProject raw request action
 * This single action can handle all OpenProject API endpoints
 */
export declare const actions: {
    rawRequest: import("@prismatic-io/spectral").ActionDefinition<{
        url: {
            label: string;
            placeholder: string;
            type: "string";
            required: true;
            comments: string;
            example: string;
            clean: (value: unknown) => string;
        };
        method: {
            label: string;
            type: "string";
            required: true;
            model: {
                label: import("axios").Method;
                value: import("axios").Method;
            }[];
            comments: string;
            clean: (value: unknown) => string;
        };
        data: {
            label: string;
            placeholder: string;
            type: "string";
            required: false;
            comments: string;
            example: string;
        };
        formData: {
            label: string;
            placeholder: string;
            type: "string";
            collection: "keyvaluelist";
            required: false;
            comments: string;
            example: string;
        };
        fileData: {
            label: string;
            placeholder: string;
            type: "string";
            collection: "keyvaluelist";
            required: false;
            comments: string;
            example: string;
        };
        fileDataFileNames: {
            label: string;
            placeholder: string;
            type: "string";
            collection: "keyvaluelist";
            required: false;
            comments: string;
            clean: (values: any) => Record<string, string> | undefined;
        };
        queryParams: {
            label: string;
            placeholder: string;
            type: "string";
            collection: "keyvaluelist";
            required: false;
            comments: string;
        };
        headers: {
            label: string;
            placeholder: string;
            type: "string";
            collection: "keyvaluelist";
            required: false;
            comments: string;
            example: string;
        };
        responseType: {
            label: string;
            placeholder: string;
            type: "string";
            default: string;
            required: true;
            comments: string;
            model: {
                label: import("axios").ResponseType;
                value: import("axios").ResponseType;
            }[];
            clean: (value: unknown) => import("axios").ResponseType;
        };
        timeout: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            example: string;
            clean: (value: unknown) => number;
        };
        debugRequest: {
            label: string;
            type: "boolean";
            required: false;
            comments: string;
            clean: (value: unknown) => boolean;
        };
        retryDelayMS: {
            label: string;
            placeholder: string;
            type: "string";
            required: false;
            comments: string;
            default: string;
            clean: (value: unknown) => number;
        };
        retryAllErrors: {
            label: string;
            type: "boolean";
            default: string;
            required: false;
            comments: string;
            clean: (value: unknown) => boolean;
        };
        maxRetries: {
            label: string;
            placeholder: string;
            type: "string";
            required: false;
            comments: string;
            default: string;
            clean: (value: unknown) => number;
        };
        useExponentialBackoff: {
            label: string;
            type: "boolean";
            default: string;
            required: false;
            comments: string;
            clean: (value: unknown) => boolean;
        };
        connection: {
            label: string;
            type: "connection";
            required: true;
        };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
        data: any;
    }>;
    makeRawRequest: import("@prismatic-io/spectral").ActionDefinition<{
        connection: {
            label: string;
            type: "connection";
            required: true;
        };
        method: {
            label: string;
            type: "string";
            required: true;
            model: {
                label: string;
                value: string;
            }[];
            default: string;
            comments: string;
        };
        path: {
            label: string;
            type: "string";
            required: true;
            comments: string;
            placeholder: string;
            example: string;
        };
        requestBody: {
            label: string;
            type: "text";
            required: false;
            comments: string;
            placeholder: string;
        };
        queryParameters: {
            label: string;
            type: "text";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
        };
        customHeaders: {
            label: string;
            type: "text";
            required: false;
            comments: string;
            placeholder: string;
        };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, any>;
};
//# sourceMappingURL=index.d.ts.map