import type { Config } from '@jest/types';

const config : Config.InitialOptions = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  transform: {'^.+\\.[jt]sx?$': 'babel-jest'},
  setupFilesAfterEnv: ['<rootDir>/src/tests/jest.setup.ts']
};

export default config;