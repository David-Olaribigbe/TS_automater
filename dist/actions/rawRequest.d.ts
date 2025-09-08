/**
 * OpenProject Raw HTTP Request action
 * Generic action for making any HTTP request to the OpenProject API
 */
export declare const makeRawRequest: import("@prismatic-io/spectral").ActionDefinition<{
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
//# sourceMappingURL=rawRequest.d.ts.map