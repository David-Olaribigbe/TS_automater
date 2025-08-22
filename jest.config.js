module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  
  // Test file patterns
  testMatch: [
    "**/__tests__/**/*.ts",
    "**/?(*.)+(spec|test).ts"
  ],
  
  // Ignore patterns
  testPathIgnorePatterns: [
    "/node_modules/",
    "/dist/"
  ],
  
  // Coverage configuration
  collectCoverage: false, // Enable with --coverage flag
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/**/*.d.ts",
    "!src/**/*.test.ts",
    "!src/**/*.spec.ts",
    "!src/**/index.ts" // Often just re-exports
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },
  
  // Module resolution (TODO: Add path mapping when needed)
  // moduleNameMapping: {
  //   "^@/(.*)$": "<rootDir>/src/$1"
  // },
  
  // Setup files
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  
  // TypeScript configuration
  transform: {
    "^.+\\.ts$": ["ts-jest", {
      tsconfig: "tsconfig.json"
    }]
  },
  
  // Module file extensions
  moduleFileExtensions: ["ts", "js", "json"],
  
  // Verbose output for debugging
  verbose: false,
  
  // Clear mocks between tests
  clearMocks: true,
  
  // Restore mocks after each test
  restoreMocks: true,
  
  // Timeout for tests (30 seconds)
  testTimeout: 30000
};
