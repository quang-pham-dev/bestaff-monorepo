import { LoggerFactory } from '../factory';
import {
  ServiceLoggers,
  createApiLogger,
  createDatabaseLogger,
  createDomainLogger,
  createFeatureLogger,
  createJobLogger,
  createRequestLogger,
  createTestLogger,
  createUserLogger,
  currentServiceLogger,
  docsLogger,
  getAllServiceLoggers,
  initializeServiceLoggers,
  mobileLogger,
  webLogger,
} from '../services';
import { beforeEach, describe, expect, it } from 'vitest';

describe('ServiceLoggers', () => {
  beforeEach(() => {
    ServiceLoggers.clearCache();
    // @ts-expect-error - Accessing private property for testing
    ServiceLoggers.initialized = false;
    // Clear factory singleton as well
    // @ts-expect-error - Accessing private static property for testing
    LoggerFactory.instance = undefined;
  });

  describe('initialize', () => {
    it('should initialize once', () => {
      ServiceLoggers.initialize();
      // @ts-expect-error - Accessing private property for testing
      expect(ServiceLoggers.initialized).toBe(true);
    });

    it('should initialize with global config', () => {
      ServiceLoggers.initialize({ level: 'error' });
      const logger = ServiceLoggers.getServiceLogger('web', 'production');
      // In production env, level should be error as we overridden it.
      expect(['error', 'silent']).toContain(logger.level);
    });
  });

  describe('getServiceLogger', () => {
    it('should create mobile logger', () => {
      const logger = ServiceLoggers.getServiceLogger('mobile');
      expect(logger).toBeDefined();
    });

    it('should create web logger', () => {
      const logger = ServiceLoggers.getServiceLogger('web');
      expect(logger).toBeDefined();
    });

    it('should create docs logger', () => {
      const logger = ServiceLoggers.getServiceLogger('docs');
      expect(logger).toBeDefined();
    });

    it('should create default logger for unknown service', () => {
      const logger = ServiceLoggers.getServiceLogger('unknown' as 'mobile');
      expect(logger).toBeDefined();
    });

    it('should cache loggers', () => {
      const logger1 = ServiceLoggers.getServiceLogger('mobile');
      const logger2 = ServiceLoggers.getServiceLogger('mobile');
      expect(logger1).toBe(logger2);
    });
  });

  describe('updateServiceLogger', () => {
    it('should replace existing logger', () => {
      const logger1 = ServiceLoggers.getServiceLogger('mobile');
      ServiceLoggers.updateServiceLogger('mobile', { level: 'error' });
      const logger2 = ServiceLoggers.getServiceLogger('mobile');
      expect(logger1).not.toBe(logger2);
      expect(['error', 'silent']).toContain(logger2.level);
    });
  });

  describe('clearCache', () => {
    it('should clear all cached loggers', () => {
      const logger1 = ServiceLoggers.getServiceLogger('mobile');
      ServiceLoggers.clearCache();
      LoggerFactory.getInstance().clearCache();
      const logger2 = ServiceLoggers.getServiceLogger('mobile');
      expect(logger1).not.toBe(logger2);
    });
  });
});

describe('Exported helper functions', () => {
  beforeEach(() => {
    ServiceLoggers.clearCache();
  });

  it('mobileLogger should return mobile logger', () => {
    expect(mobileLogger()).toBeDefined();
  });

  it('webLogger should return web logger', () => {
    expect(webLogger()).toBeDefined();
  });

  it('docsLogger should return docs logger', () => {
    expect(docsLogger()).toBeDefined();
  });

  it('currentServiceLogger should return logger based on detected service', () => {
    expect(currentServiceLogger()).toBeDefined();
  });

  it('initializeServiceLoggers should call ServiceLoggers.initialize', () => {
    // @ts-expect-error - Accessing private property for testing
    ServiceLoggers.initialized = false;
    initializeServiceLoggers();
    // @ts-expect-error - Accessing private property for testing
    expect(ServiceLoggers.initialized).toBe(true);
  });

  it('getAllServiceLoggers should return all loggers', () => {
    const loggers = getAllServiceLoggers();
    expect(loggers.mobile).toBeDefined();
    expect(loggers.web).toBeDefined();
    expect(loggers.docs).toBeDefined();
  });
});

describe('Scoped loggers', () => {
  it('createDomainLogger should add domain context', () => {
    const logger = createDomainLogger('auth');
    expect(logger.getCurrentContext().domain).toBe('auth');
  });

  it('createFeatureLogger should add feature context', () => {
    const logger = createFeatureLogger('login');
    expect(logger.getCurrentContext().feature).toBe('login');
  });

  it('createUserLogger should add userId context', () => {
    const logger = createUserLogger('user-1');
    expect(logger.getCurrentContext().userId).toBe('user-1');
  });

  it('createRequestLogger should add requestId context', () => {
    const logger = createRequestLogger('req-1', 'user-1');
    const ctx = logger.getCurrentContext();
    expect(ctx.requestId).toBe('req-1');
    expect(ctx.userId).toBe('user-1');
  });

  it('createDatabaseLogger should add database context', () => {
    const logger = createDatabaseLogger('main');
    const ctx = logger.getCurrentContext();
    expect(ctx.database).toBe('main');
    expect(ctx.component).toBe('database');
  });

  it('createApiLogger should add api context', () => {
    const logger = createApiLogger('stripe');
    const ctx = logger.getCurrentContext();
    expect(ctx.api).toBe('stripe');
    expect(ctx.component).toBe('external-api');
  });

  it('createJobLogger should add job context', () => {
    const logger = createJobLogger('backup', 'job-1');
    const ctx = logger.getCurrentContext();
    expect(ctx.job).toBe('backup');
    expect(ctx.jobId).toBe('job-1');
    expect(ctx.component).toBe('background-job');
  });

  it('createTestLogger should create test logger', () => {
    const logger = createTestLogger('suite', 'case');
    const ctx = logger.getCurrentContext();
    expect(ctx.testSuite).toBe('suite');
    expect(ctx.testCase).toBe('case');
    expect(ctx.component).toBe('test');
    expect(['warn', 'silent']).toContain(logger.level);
  });
});
