// OpenProject API Client Tests

import { Connection, ConnectionError } from "@prismatic-io/spectral";
import { createOpenProjectClient, validateOpenProjectConnection, getOpenProjectVersion } from "../client";

// Mock the HTTP client
jest.mock("@prismatic-io/spectral/dist/clients/http", () => ({
  createClient: jest.fn(),
}));

describe("OpenProject API Client", () => {
  const mockConnection: Connection = {
    key: "test-connection",
    configVarKey: "test-config",
    fields: {
      endpoint: "https://demo.openproject.org",
      apiKey: "test-api-key",
      timeout: 30000,
    },
  };

  const mockConnectionWithApiV3: Connection = {
    key: "test-connection-v3",
    configVarKey: "test-config-v3",
    fields: {
      endpoint: "https://demo.openproject.org/api/v3",
      apiKey: "test-api-key",
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createOpenProjectClient", () => {
    it("should create client with correct configuration", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      const mockHttpClient = { get: jest.fn(), post: jest.fn() };
      createClient.mockReturnValue(mockHttpClient);

      const client = await createOpenProjectClient(mockConnection);

      expect(createClient).toHaveBeenCalledWith({
        baseUrl: "https://demo.openproject.org/api/v3",
        timeout: 30000,
        headers: {
          "Authorization": "Basic YXBpa2V5OnRlc3QtYXBpLWtleQ==", // base64("apikey:test-api-key")
          "Content-Type": "application/json",
          "Accept": "application/hal+json",
          "User-Agent": "Prismatic-OpenProject-Component/1.0.0",
        },
        responseType: "json",
      });

      expect(client).toBe(mockHttpClient);
    });

    it("should handle endpoint that already has /api/v3", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      createClient.mockReturnValue({});

      await createOpenProjectClient(mockConnectionWithApiV3);

      expect(createClient).toHaveBeenCalledWith(
        expect.objectContaining({
          baseUrl: "https://demo.openproject.org/api/v3",
        })
      );
    });

    it("should use default timeout when not provided", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      createClient.mockReturnValue({});

      const connectionWithoutTimeout: Connection = {
        key: "test-no-timeout",
        configVarKey: "test-config-no-timeout",
        fields: {
          endpoint: "https://demo.openproject.org",
          apiKey: "test-api-key",
        },
      };

      await createOpenProjectClient(connectionWithoutTimeout);

      expect(createClient).toHaveBeenCalledWith(
        expect.objectContaining({
          timeout: 30000,
        })
      );
    });

    it("should throw ConnectionError when endpoint is missing", async () => {
      const connectionWithoutEndpoint: Connection = {
        key: "test-no-endpoint",
        configVarKey: "test-config-no-endpoint",
        fields: {
          apiKey: "test-api-key",
        },
      };

      await expect(createOpenProjectClient(connectionWithoutEndpoint))
        .rejects
        .toThrow(ConnectionError);
    });

    it("should throw ConnectionError when API key is missing", async () => {
      const connectionWithoutApiKey: Connection = {
        key: "test-no-apikey",
        configVarKey: "test-config-no-apikey",
        fields: {
          endpoint: "https://demo.openproject.org",
        },
      };

      await expect(createOpenProjectClient(connectionWithoutApiKey))
        .rejects
        .toThrow(ConnectionError);
    });
  });

  describe("validateOpenProjectConnection", () => {
    it("should return true for valid connection", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      const mockHttpClient = {
        get: jest.fn().mockResolvedValue({
          data: {
            _type: "Root",
            _links: {
              self: { href: "/api/v3" }
            }
          }
        }),
      };
      createClient.mockReturnValue(mockHttpClient);

      const result = await validateOpenProjectConnection(mockConnection);

      expect(result).toBe(true);
      expect(mockHttpClient.get).toHaveBeenCalledWith("");
    });

    it("should return false for invalid response", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      const mockHttpClient = {
        get: jest.fn().mockResolvedValue({
          data: { invalid: "response" }
        }),
      };
      createClient.mockReturnValue(mockHttpClient);

      const result = await validateOpenProjectConnection(mockConnection);

      expect(result).toBe(false);
    });

    it("should return false when request fails", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      const mockHttpClient = {
        get: jest.fn().mockRejectedValue(new Error("Network error")),
      };
      createClient.mockReturnValue(mockHttpClient);

      // Mock console.error to avoid test output noise
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const result = await validateOpenProjectConnection(mockConnection);

      expect(result).toBe(false);
      expect(consoleSpy).toHaveBeenCalledWith(
        "OpenProject connection validation failed:",
        "Network error"
      );

      consoleSpy.mockRestore();
    });
  });

  describe("getOpenProjectVersion", () => {
    it("should return instance name when available", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      const mockHttpClient = {
        get: jest.fn().mockResolvedValue({
          data: {
            instanceName: "OpenProject Demo",
            coreVersion: "13.0.0"
          }
        }),
      };
      createClient.mockReturnValue(mockHttpClient);

      const version = await getOpenProjectVersion(mockConnection);

      expect(version).toBe("OpenProject Demo");
    });

    it("should return core version when instance name not available", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      const mockHttpClient = {
        get: jest.fn().mockResolvedValue({
          data: {
            coreVersion: "13.0.0"
          }
        }),
      };
      createClient.mockReturnValue(mockHttpClient);

      const version = await getOpenProjectVersion(mockConnection);

      expect(version).toBe("13.0.0");
    });

    it("should return 'unknown' when request fails", async () => {
      const { createClient } = require("@prismatic-io/spectral/dist/clients/http");
      const mockHttpClient = {
        get: jest.fn().mockRejectedValue(new Error("Network error")),
      };
      createClient.mockReturnValue(mockHttpClient);

      const version = await getOpenProjectVersion(mockConnection);

      expect(version).toBe("unknown");
    });
  });
});
