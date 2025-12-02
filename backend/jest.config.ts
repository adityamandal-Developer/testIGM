import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  verbose: true,
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1', // Support for path aliases in tests
  },
  moduleDirectories: ['node_modules', 'src'],
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/server.ts'
  ],
  testMatch: ['**/*.test.ts', '**/*.spec.ts'],
};

export default config;
