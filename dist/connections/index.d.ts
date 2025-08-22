/**
 * OpenProject API Key connection
 * Uses Basic Auth with "apikey" username and user's API key as password
 */
export declare const apiKeyConnection: {
    key: string;
    display: {
        label: string;
        description: string;
        iconPath: string;
    };
    inputs: {
        endpoint: {
            label: string;
            type: "string";
            required: true;
            comments: string;
            example: string;
            placeholder: string;
        };
        apiKey: {
            label: string;
            type: "password";
            required: true;
            comments: string;
            placeholder: string;
        };
        timeout: {
            label: string;
            type: "string";
            required: false;
            default: string;
            comments: string;
            clean: (value: unknown, defaultValue?: number) => number;
        };
        allowSelfSignedCerts: {
            label: string;
            type: "boolean";
            required: false;
            default: string;
            comments: string;
            clean: (value: unknown, defaultValue?: boolean) => boolean;
        };
    };
    perform: (context: any, { endpoint, apiKey, timeout, allowSelfSignedCerts, }: {
        endpoint: string;
        apiKey: string;
        timeout?: number;
        allowSelfSignedCerts?: boolean;
    }) => Promise<{
        details: {
            key: string;
            value: string;
        }[];
    }>;
};
/**
 * Export all OpenProject connections
 */
export declare const connections: {
    key: string;
    display: {
        label: string;
        description: string;
        iconPath: string;
    };
    inputs: {
        endpoint: {
            label: string;
            type: "string";
            required: true;
            comments: string;
            example: string;
            placeholder: string;
        };
        apiKey: {
            label: string;
            type: "password";
            required: true;
            comments: string;
            placeholder: string;
        };
        timeout: {
            label: string;
            type: "string";
            required: false;
            default: string;
            comments: string;
            clean: (value: unknown, defaultValue?: number) => number;
        };
        allowSelfSignedCerts: {
            label: string;
            type: "boolean";
            required: false;
            default: string;
            comments: string;
            clean: (value: unknown, defaultValue?: boolean) => boolean;
        };
    };
    perform: (context: any, { endpoint, apiKey, timeout, allowSelfSignedCerts, }: {
        endpoint: string;
        apiKey: string;
        timeout?: number;
        allowSelfSignedCerts?: boolean;
    }) => Promise<{
        details: {
            key: string;
            value: string;
        }[];
    }>;
}[];
//# sourceMappingURL=index.d.ts.map