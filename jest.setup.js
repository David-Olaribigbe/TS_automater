// Jest setup file for OpenProject component tests
// This file runs before each test suite

// Global test configuration
global.console = {
  ...console,
  // Uncomment to suppress console logs during tests
  // log: jest.fn(),
  // warn: jest.fn(),
  // error: jest.fn(),
};

// Mock environment variables for testing
process.env.NODE_ENV = 'test';

// Setup test timeouts for async operations
jest.setTimeout(30000);

// Global test utilities
global.mockConnection = {
  fields: {
    endpoint: 'https://demo.openproject.org/api/v3',
    apiKey: 'test-api-key',
    timeout: '30000'
  }
};

// Common test helpers
global.createMockResponse = (data, status = 200) => ({
  data,
  status,
  statusText: status === 200 ? 'OK' : 'Error',
  headers: {
    'content-type': 'application/hal+json'
  }
});

// OpenProject HAL+JSON mock response helper
global.createHalJsonResponse = (type, data, links = {}) => ({
  _type: type,
  _links: {
    self: { href: 'https://demo.openproject.org/api/v3/test' },
    ...links
  },
  ...data
});

// Pagination mock helper
global.createPaginatedResponse = (items, total, offset = 0, pageSize = 20) => ({
  _type: 'Collection',
  total,
  count: items.length,
  pageSize,
  offset,
  _embedded: {
    elements: items
  },
  _links: {
    self: { href: 'https://demo.openproject.org/api/v3/test' }
  }
});
