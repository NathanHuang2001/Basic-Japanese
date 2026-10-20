import type { Config } from '@jest/types';

const config : Config.InitialOptions = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/tests/jest.setup.ts']
};

export default config;