import {
  LogPerformance,
  createFunctionTracker,
  createMetricsCollector,
  createPerformanceTimer,
  measureAsync,
  measureSync,
} from './metrics';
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
  initializeServiceLoggers,
  mobileLogger,
  webLogger,
} from './services';
import type {
  BeStaffLogger,
  ErrorInfo,
  LogContext,
  LogLevel,
  LoggerConfig,
  PerformanceMetrics,
  ServiceType,
} from './types';

export type {
  BeStaffLogger,
  LoggerConfig,
  LogLevel,
  Environment,
  ServiceType,
  LogContext,
  ErrorInfo,
  PerformanceMetrics,
  HttpLoggerOptions,
  TransportConfig,
  TransportType,
  LoggerFactoryOptions,
  AsyncContext,
} from './types';

// Configuration utilities
export {
  createBaseConfig,
  getEnvironment,
  getServiceName,
  getVersion,
  getLogLevel,
  shouldEnablePretty,
  isBrowser,
  isNode,
} from './config';

// Logger factory
export {
  LoggerFactory,
  createLogger,
  getLoggerFactory,
  configureLogger,
} from './factory';

// Core logger implementation
export { BeStaffLoggerImpl, createBeStaffLogger } from './logger';

// Formatting utilities
export {
  ErrorSerializer,
  PerformanceFormatter,
  ContextFormatter,
  MessageFormatter,
} from './formatters';

// Service-specific loggers
export {
  ServiceLoggers,
  mobileLogger,
  webLogger,
  docsLogger,
  currentServiceLogger,
  createDomainLogger,
  createFeatureLogger,
  createUserLogger,
  createRequestLogger,
  createDatabaseLogger,
  createApiLogger,
  createJobLogger,
  createTestLogger,
  initializeServiceLoggers,
  getAllServiceLoggers,
} from './services';

// Performance monitoring and metrics
export {
  LogPerformance,
  PerformanceTimer,
  MetricsCollector,
  FunctionTracker,
  createPerformanceTimer,
  createMetricsCollector,
  createFunctionTracker,
  measureAsync,
  measureSync,
} from './metrics';

export default currentServiceLogger;

let cachedLogger: BeStaffLogger | undefined;

const getLoggerInstance = (): BeStaffLogger => {
  if (!cachedLogger) {
    cachedLogger = currentServiceLogger();
  }
  return cachedLogger;
};

/**
 * Get the current service logger instance (lazy, no side effects on import).
 */
export function getLogger(): BeStaffLogger {
  return getLoggerInstance();
}

/**
 * Quick access to the current service logger without eager initialization.
 */
export const logger = {
  trace: (obj: object | string, msg?: string, ...args: unknown[]) =>
    getLoggerInstance().trace(obj as object, msg, ...args),
  debug: (obj: object | string, msg?: string, ...args: unknown[]) =>
    getLoggerInstance().debug(obj as object, msg, ...args),
  info: (obj: object | string, msg?: string, ...args: unknown[]) =>
    getLoggerInstance().info(obj as object, msg, ...args),
  warn: (obj: object | string, msg?: string, ...args: unknown[]) =>
    getLoggerInstance().warn(obj as object, msg, ...args),
  error: (obj: object | string, msg?: string, ...args: unknown[]) =>
    getLoggerInstance().error(obj as object, msg, ...args),
  fatal: (obj: object | string, msg?: string, ...args: unknown[]) =>
    getLoggerInstance().fatal(obj as object, msg, ...args),
  withContext: (context: Partial<LogContext>) =>
    getLoggerInstance().withContext(context),
  withClearContext: () => getLoggerInstance().withClearContext(),
  getCurrentContext: () => getLoggerInstance().getCurrentContext(),
  withError: (error: Error | ErrorInfo) => getLoggerInstance().withError(error),
  withMetrics: (metrics: PerformanceMetrics) =>
    getLoggerInstance().withMetrics(metrics),
  withRequest: (requestId: string, userId?: string) =>
    getLoggerInstance().withRequest(requestId, userId),
  time: (label?: string) => getLoggerInstance().time(label),
  timeEnd: (label: string, level?: LogLevel) =>
    getLoggerInstance().timeEnd(label, level),
  child: (bindings: Record<string, unknown>) =>
    getLoggerInstance().child(bindings),
  flush: () => getLoggerInstance().flush(),
  get level() {
    return getLoggerInstance().level;
  },
  set level(level: string) {
    getLoggerInstance().level = level;
  },
  get levelVal() {
    return getLoggerInstance().levelVal;
  },
  isLevelEnabled: (level: string) => getLoggerInstance().isLevelEnabled(level),
};

// Re-export pino types for convenience
export type {
  Logger as PinoLogger,
  LoggerOptions as PinoLoggerOptions,
} from 'pino';

/**
 * Initialize the logger package with global configuration
 *
 * @example
 * ```typescript
 * import { initialize } from '@bestaff/logger';
 *
 * initialize({
 *   service: 'web',
 *   environment: 'production',
 *   level: 'info'
 * });
 * ```
 */
export function initialize(config?: Partial<LoggerConfig>): void {
  initializeServiceLoggers(config);
  ServiceLoggers.clearCache();
  cachedLogger = undefined;
}

/**
 * Quick setup for common use cases
 */
export const quick = {
  /**
   * Get logger for mobile applications
   */
  mobile: () => mobileLogger(),

  /**
   * Get logger for web applications
   */
  web: () => webLogger(),

  /**
   * Get logger for docs applications
   */
  docs: () => docsLogger(),

  /**
   * Get logger for current service (auto-detected)
   */
  current: () => currentServiceLogger(),
};

/**
 * Utility functions for common logging scenarios
 */
export const utils = {
  /**
   * Create a request-scoped logger
   */
  request: (requestId: string, userId?: string, service?: ServiceType) =>
    createRequestLogger(requestId, userId, service),

  /**
   * Create a user-scoped logger
   */
  user: (userId: string, service?: ServiceType) =>
    createUserLogger(userId, service),

  /**
   * Create a feature-scoped logger
   */
  feature: (feature: string, service?: ServiceType) =>
    createFeatureLogger(feature, service),

  /**
   * Create a domain-scoped logger
   */
  domain: (domain: string, service?: ServiceType) =>
    createDomainLogger(domain, service),

  /**
   * Create a database logger
   */
  database: (database: string, service?: ServiceType) =>
    createDatabaseLogger(database, service),

  /**
   * Create an API logger
   */
  api: (apiName: string, service?: ServiceType) =>
    createApiLogger(apiName, service),

  /**
   * Create a job logger
   */
  job: (jobName: string, jobId?: string, service?: ServiceType) =>
    createJobLogger(jobName, jobId, service),

  /**
   * Create a test logger
   */
  test: (testSuite?: string, testCase?: string) =>
    createTestLogger(testSuite, testCase),
};

/**
 * Performance monitoring utilities
 */
export const performance = {
  /**
   * Decorator for automatic performance logging
   */
  get decorator() {
    return LogPerformance;
  },

  /**
   * Create a performance timer
   */
  timer: (logger: BeStaffLogger) => createPerformanceTimer(logger),

  /**
   * Create a metrics collector
   */
  metrics: (logger: BeStaffLogger) => createMetricsCollector(logger),

  /**
   * Create a function tracker
   */
  tracker: (logger: BeStaffLogger) => createFunctionTracker(logger),

  /**
   * Measure async function performance
   */
  measureAsync,

  /**
   * Measure sync function performance
   */
  measureSync,
};
