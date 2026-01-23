import type {
  Environment,
  LogLevel,
  LoggerConfig,
  ServiceType,
  TransportConfig,
} from './types';
import type { LoggerOptions as PinoLoggerOptions } from 'pino';

const GLOBAL_ENV_PREFIX = '__BESTAFF_';

function readGlobalValue(key: string): string | undefined {
  if (typeof globalThis === 'undefined') return undefined;
  const globalValue =
    (globalThis as unknown as Record<string, unknown>)[key] ??
    (globalThis as unknown as Record<string, unknown>)[
      `${GLOBAL_ENV_PREFIX}${key}`
    ];
  return typeof globalValue === 'string' ? globalValue : undefined;
}

function readEnvValue(...keys: string[]): string | undefined {
  for (const key of keys) {
    if (typeof process !== 'undefined' && process.env?.[key]) {
      return process.env[key];
    }
    const globalValue = readGlobalValue(key);
    if (globalValue) return globalValue;
  }

  return undefined;
}

// Default log levels by environment
const DEFAULT_LOG_LEVELS: Record<Environment, LogLevel> = {
  development: 'debug',
  test: 'warn',
  staging: 'info',
  production: 'info',
};

// Default transport configurations by environment
const DEFAULT_TRANSPORTS: Record<Environment, TransportConfig[]> = {
  development: [
    {
      type: 'console',
      level: 'debug',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
      },
    },
  ],
  test: [
    {
      type: 'console',
      level: 'warn',
      options: {
        colorize: false,
        sync: true,
      },
    },
  ],
  staging: [
    {
      type: 'console',
      level: 'info',
      options: {
        colorize: false,
        translateTime: 'SYS:iso',
      },
    },
  ],
  production: [
    {
      type: 'console',
      level: 'info',
      options: {
        colorize: false,
        translateTime: 'SYS:iso',
      },
    },
  ],
};

// Base pino options by environment
const BASE_PINO_OPTIONS: Record<Environment, Partial<PinoLoggerOptions>> = {
  development: {
    level: 'debug',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
        singleLine: false,
        hideObject: false,
      },
    },
    formatters: {
      level: (label: string) => ({ level: label }),
    },
  },
  test: {
    level: 'warn',
    enabled: false,
  },
  staging: {
    level: 'info',
    formatters: {
      level: (label: string) => ({ level: label }),
    },
    timestamp: () => `,"timestamp":"${new Date().toISOString()}"`,
  },
  production: {
    level: 'info',
    formatters: {
      level: (label: string) => ({ level: label }),
    },
    timestamp: () => `,"timestamp":"${new Date().toISOString()}"`,
    redact: {
      paths: [
        'password',
        'token',
        'authorization',
        'cookie',
        'req.headers.authorization',
        'req.headers.cookie',
        'res.headers["set-cookie"]',
      ],
      censor: '[REDACTED]',
    },
  },
};

// Service-specific configurations
const SERVICE_CONFIGS: Record<ServiceType, Partial<LoggerConfig>> = {
  mobile: {
    enablePretty: true,
    enableHttp: false,
    enableMetrics: false,
  },
  web: {},
  docs: {},
};

/**
 * Get environment from various sources
 */
export function getEnvironment(): Environment {
  const env =
    readEnvValue(
      'NODE_ENV',
      'ENVIRONMENT',
      'NEXT_PUBLIC_ENVIRONMENT',
      'NEXT_PUBLIC_ENV',
    ) || 'development';

  switch (env.toLowerCase()) {
    case 'prod':
    case 'production':
      return 'production';
    case 'stage':
    case 'staging':
      return 'staging';
    case 'test':
    case 'testing':
      return 'test';
    case 'dev':
    case 'development':
    default:
      return 'development';
  }
}

/**
 * Get service name from package.json or environment
 */
export function getServiceName(): ServiceType {
  const service =
    readEnvValue(
      'SERVICE_NAME',
      'NEXT_PUBLIC_SERVICE_NAME',
      'APP_NAME',
      'NEXT_PUBLIC_APP_NAME',
      'BESTAFF_SERVICE',
    ) || 'mobile';

  // Map common service names to our types
  const serviceMap: Record<string, ServiceType> = {
    mobile: 'mobile',
    web: 'web',
    docs: 'docs',
  };

  const normalized = service.toLowerCase();

  if (serviceMap[normalized]) {
    return serviceMap[normalized];
  }

  if (normalized.includes('web')) {
    return 'web';
  }

  if (normalized.includes('docs')) {
    return 'docs';
  }

  if (normalized.includes('mobile')) {
    return 'mobile';
  }

  return 'mobile';
}

/**
 * Get application version
 */
export function getVersion(): string {
  const envVersion = readEnvValue(
    'APP_VERSION',
    'NEXT_PUBLIC_APP_VERSION',
    'BESTAFF_VERSION',
  );

  if (envVersion) return envVersion;

  if (typeof process !== 'undefined' && process.env?.npm_package_version) {
    return process.env.npm_package_version;
  }

  return '1.0.0';
}

/**
 * Create base logger configuration
 */
export function createBaseConfig(
  service?: ServiceType,
  environment?: Environment,
  overrides?: Partial<LoggerConfig>,
): LoggerConfig {
  const env = environment || getEnvironment();
  const svc = service || getServiceName();
  const version = getVersion();
  const level = getLogLevel(env);
  const enablePretty = shouldEnablePretty(env);

  const baseConfig: LoggerConfig = {
    service: svc,
    environment: env,
    level,
    version,
    transports: DEFAULT_TRANSPORTS[env],
    enablePretty,
    enableHttp: true,
    enableMetrics: env !== 'test',
    context: {
      service: svc,
      environment: env,
      version,
    },
    pinoOptions: {
      ...BASE_PINO_OPTIONS[env],
      name: `bestaff-${svc}`,
      base: {
        service: svc,
        environment: env,
        version,
      },
    },
  };

  // Apply service-specific configurations
  const serviceConfig = SERVICE_CONFIGS[svc] || {};

  // Merge configurations
  const mergedConfig = {
    ...baseConfig,
    ...serviceConfig,
    ...overrides,
  };

  // Ensure test environment settings are preserved
  if (env === 'test') {
    mergedConfig.enableMetrics = false;
  }

  return {
    ...mergedConfig,
    context: {
      ...baseConfig.context,
      ...serviceConfig.context,
      ...overrides?.context,
    },
    pinoOptions: {
      ...baseConfig.pinoOptions,
      ...serviceConfig.pinoOptions,
      ...overrides?.pinoOptions,
    },
  };
}

/**
 * Get log level from environment variable
 */
export function getLogLevel(environment: Environment): LogLevel {
  const envLevel = readEnvValue(
    'LOG_LEVEL',
    'NEXT_PUBLIC_LOG_LEVEL',
  )?.toLowerCase() as LogLevel;

  if (
    envLevel &&
    ['trace', 'debug', 'info', 'warn', 'error', 'fatal'].includes(envLevel)
  ) {
    return envLevel;
  }

  return DEFAULT_LOG_LEVELS[environment];
}

/**
 * Check if pretty logging should be enabled
 */
export function shouldEnablePretty(environment: Environment): boolean {
  const envPretty = readEnvValue('LOG_PRETTY', 'NEXT_PUBLIC_LOG_PRETTY');

  if (envPretty !== undefined) {
    return envPretty.toLowerCase() === 'true';
  }

  return environment === 'development';
}

/**
 * Check if we're running in a browser environment
 */
export function isBrowser(): boolean {
  return (
    (typeof window !== 'undefined' && typeof window.document !== 'undefined') ||
    (typeof navigator !== 'undefined' && navigator.product === 'ReactNative')
  );
}

/**
 * Check if we're running in a Node.js environment
 */
export function isNode(): boolean {
  return typeof process !== 'undefined' && !!process.versions?.node;
}
