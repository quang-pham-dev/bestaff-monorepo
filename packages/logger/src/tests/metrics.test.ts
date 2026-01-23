import {
  FunctionTracker,
  LogPerformance,
  MetricsCollector,
  PerformanceTimer,
  createFunctionTracker,
  createMetricsCollector,
  createPerformanceTimer,
  measureAsync,
  measureSync,
} from '../metrics';
import type { BeStaffLogger, LogLevel } from '../types';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Helper interface for metric log data
interface MetricLogData {
  metric?: {
    name: string;
    value: number;
    unit: string;
    tags: Record<string, string>;
    type?: string;
  };
  function?: string;
  stats?: {
    executions: number;
    errors?: number;
    errorRate?: number;
  };
  functionStats?: Record<string, unknown>;
  measure?: string;
  success?: boolean;
  error?: {
    message: string;
  };
}

// Mock logger for testing
// Mock logger for testing type
interface MockLogger extends BeStaffLogger {
  logs: Array<{
    level: LogLevel;
    data?: Record<string, unknown>;
    message?: string;
  }>;
}

const createMockLogger = (): MockLogger => {
  const logs: Array<{
    level: LogLevel;
    data?: Record<string, unknown>;
    message?: string;
  }> = [];

  const createLogFunction = (level: LogLevel) => {
    return vi.fn((...args: unknown[]) => {
      if (args.length === 1) {
        // logger.info(message) or logger.info({ data })
        if (typeof args[0] === 'string') {
          logs.push({ level, message: args[0] });
        } else {
          logs.push({ level, data: args[0] as Record<string, unknown> });
        }
      } else if (args.length === 2) {
        // logger.info({ data }, message)
        logs.push({
          level,
          data: args[0] as Record<string, unknown>,
          message: args[1] as string,
        });
      } else {
        logs.push({
          level,
          data: args[0] as Record<string, unknown>,
          message: args[1] as string,
        });
      }
    });
  };

  const mockLogger = {
    logs,
    trace: createLogFunction('trace'),
    debug: createLogFunction('debug'),
    info: createLogFunction('info'),
    warn: createLogFunction('warn'),
    error: createLogFunction('error'),
    fatal: createLogFunction('fatal'),

    // Additional required methods for BeStaffLogger
    withContext: vi.fn(() => mockLogger),
    withError: vi.fn(() => mockLogger),
    withMetrics: vi.fn(() => mockLogger),
    withRequest: vi.fn(() => mockLogger),
    time: vi.fn(() => () => {}),
    timeEnd: vi.fn(),
    child: vi.fn(() => mockLogger),
    flush: vi.fn(),
    clearContext: vi.fn(() => mockLogger),
    getCurrentContext: vi.fn(() => ({})),
    withClearContext: vi.fn(() => mockLogger),
    logRequest: vi.fn(),
    logResponse: vi.fn(),
    logQuery: vi.fn(),
    logCache: vi.fn(),
    logApiCall: vi.fn(),
    silent: vi.fn(),

    // Pino compatibility properties
    level: 'info',
    levelVal: 30,
    isLevelEnabled: vi.fn(() => true),
    version: '7.0.0',
    bindings: vi.fn(() => ({})),
    useLevelLabels: true,
    levels: { values: { info: 30 } },
    addLevel: vi.fn(() => true),
    serializers: {},
  } as unknown as MockLogger;

  return mockLogger;
};

describe('metrics', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('LogPerformance decorator', () => {
    it('should measure sync method performance', () => {
      const mockLogger = createMockLogger();

      const target = {
        constructor: { name: 'TestClass' },
      };
      const propertyName = 'syncMethod';
      const descriptor = {
        value: vi.fn().mockReturnValue('ok'),
      };

      const decorated = LogPerformance(mockLogger)(
        target,
        propertyName,
        descriptor,
      );
      const result = decorated.value.call(target);

      expect(result).toBe('ok');
      expect(mockLogger.info).toHaveBeenCalled();
    });

    it('should measure async method performance', async () => {
      const mockLogger = createMockLogger();

      const target = {
        constructor: { name: 'TestClass' },
      };
      const propertyName = 'asyncMethod';
      const descriptor = {
        value: vi.fn().mockResolvedValue('async ok'),
      };

      const decorated = LogPerformance(mockLogger)(
        target,
        propertyName,
        descriptor,
      );
      const result = await decorated.value.call(target);

      expect(result).toBe('async ok');
      expect(mockLogger.info).toHaveBeenCalled();
    });

    it('should handle decorator errors', async () => {
      const mockLogger = createMockLogger();

      const target = {
        constructor: { name: 'TestClass' },
      };
      const propertyName = 'throwMethod';
      const descriptor = {
        value: vi.fn().mockImplementation(() => {
          throw new Error('decorator error');
        }),
      };

      const decorated = LogPerformance(mockLogger)(
        target,
        propertyName,
        descriptor,
      );
      expect(() => decorated.value.call(target)).toThrow('decorator error');
      expect(mockLogger.error).toHaveBeenCalled();
    });

    it('should handle async decorator errors', async () => {
      const mockLogger = createMockLogger();

      class TestClass {
        async asyncThrowMethod() {
          throw new Error('async decorator error');
        }
      }
      const target = new TestClass();
      const propertyName = 'asyncThrowMethod';
      const descriptor = {
        value: vi.fn().mockRejectedValue(new Error('async decorator error')),
      };

      const decorated = LogPerformance(mockLogger)(
        target,
        propertyName,
        descriptor,
      );
      await expect(decorated.value.call(target)).rejects.toThrow(
        'async decorator error',
      );
      expect(mockLogger.error).toHaveBeenCalled();
    });
  });

  describe('PerformanceTimer', () => {
    let timer: PerformanceTimer;
    let mockLogger: ReturnType<typeof createMockLogger>;

    beforeEach(() => {
      mockLogger = createMockLogger();
      timer = new PerformanceTimer(mockLogger);
    });

    it('should start and end timers', () => {
      timer.start('test-timer');

      vi.advanceTimersByTime(1000);

      const duration = timer.end('test-timer');

      expect(duration).toBe(1000);
      expect(mockLogger.debug).toHaveBeenCalledWith(
        'Timer started: test-timer',
      );
      expect(mockLogger.info).toHaveBeenCalled();
    });

    it('should handle non-existent timer', () => {
      const duration = timer.end('non-existent');

      expect(duration).toBe(0);
      expect(mockLogger.warn).toHaveBeenCalledWith(
        "Timer 'non-existent' not found",
      );
    });

    it('should get elapsed time without ending timer', () => {
      timer.start('test-timer');

      vi.advanceTimersByTime(500);

      const elapsed = timer.elapsed('test-timer');

      expect(elapsed).toBe(500);
      expect(timer.exists('test-timer')).toBe(true);
    });

    it('should check if timer exists', () => {
      expect(timer.exists('test-timer')).toBe(false);

      timer.start('test-timer');

      expect(timer.exists('test-timer')).toBe(true);
    });

    it('should clear all timers', () => {
      timer.start('timer1');
      timer.start('timer2');

      expect(timer.getActiveTimers()).toEqual(['timer1', 'timer2']);

      timer.clear();

      expect(timer.getActiveTimers()).toEqual([]);
    });

    it('should log with custom level and additional data', () => {
      timer.start('test-timer');

      vi.advanceTimersByTime(1000);

      timer.end('test-timer', 'warn', { customField: 'value' });

      expect(mockLogger.warn).toHaveBeenCalled();
      expect(
        mockLogger.logs.find((log) => log.level === 'warn')?.data?.customField,
      ).toBe('value');
    });
  });

  describe('MetricsCollector', () => {
    let collector: MetricsCollector;
    let mockLogger: ReturnType<typeof createMockLogger>;

    beforeEach(() => {
      mockLogger = createMockLogger();
      collector = new MetricsCollector(mockLogger);
    });

    afterEach(() => {
      collector.stopCollection();
    });

    it('should start and stop collection', () => {
      expect(() => collector.startCollection(1000)).not.toThrow();
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Started metrics collection with 1000ms interval',
      );

      collector.stopCollection();
      expect(mockLogger.info).toHaveBeenCalledWith(
        'Stopped metrics collection',
      );
    });

    it('should not start collection twice', () => {
      collector.startCollection(1000);
      collector.startCollection(1000);

      expect(mockLogger.warn).toHaveBeenCalledWith(
        'Metrics collection already started',
      );
    });

    it('should collect system metrics with event loop lag', async () => {
      // hrtime is normally available in Node.js
      collector.collectSystemMetrics();

      // The event loop lag is collected using setImmediate
      vi.runAllTimers();

      expect(mockLogger.debug).toHaveBeenCalledWith(
        expect.objectContaining({ eventLoopLag: expect.any(Number) }),
        expect.stringContaining('System metrics collected'),
      );
    });

    it('should handle missing process for metrics', () => {
      const originalProcess = global.process;
      // @ts-expect-error - Accessing global process for testing
      global.process = undefined;

      collector.collectSystemMetrics();

      expect(mockLogger.debug).toHaveBeenCalled();
      global.process = originalProcess;
    });

    it('should log custom metrics', () => {
      collector.logMetrics('response_time', 250, 'ms', {
        endpoint: '/api/users',
      });

      expect(mockLogger.info).toHaveBeenCalled();
      const log = mockLogger.logs.find((log) => log.level === 'info');
      expect((log?.data as MetricLogData)?.metric?.name).toBe('response_time');
      expect((log?.data as MetricLogData)?.metric?.value).toBe(250);
      expect((log?.data as MetricLogData)?.metric?.unit).toBe('ms');
      expect((log?.data as MetricLogData)?.metric?.tags.endpoint).toBe(
        '/api/users',
      );
    });

    it('should log counter metrics', () => {
      collector.logCounter('api_requests', 5, { status: '200' });

      expect(mockLogger.info).toHaveBeenCalled();
      const log = mockLogger.logs.find((log) => log.level === 'info');
      expect((log?.data as MetricLogData)?.metric?.name).toBe('api_requests');
      expect((log?.data as MetricLogData)?.metric?.value).toBe(5);
      expect((log?.data as MetricLogData)?.metric?.unit).toBe('count');
    });

    it('should log gauge metrics', () => {
      collector.logGauge('memory_usage', 85.5, '%', { type: 'heap' });

      expect(mockLogger.info).toHaveBeenCalled();
      const log = mockLogger.logs.find((log) => log.level === 'info');
      expect((log?.data as MetricLogData).metric?.name).toBe('memory_usage');
      expect((log?.data as MetricLogData).metric?.value).toBe(85.5);
      expect((log?.data as MetricLogData).metric?.unit).toBe('%');
    });

    it('should log histogram metrics', () => {
      collector.logHistogram('request_duration', 125, 'ms', { method: 'GET' });

      expect(mockLogger.info).toHaveBeenCalled();
      const log = mockLogger.logs.find((log) => log.level === 'info');
      expect((log?.data as MetricLogData).metric?.tags.type).toBe('histogram');
    });
  });

  describe('FunctionTracker', () => {
    let tracker: FunctionTracker;
    let mockLogger: ReturnType<typeof createMockLogger>;

    beforeEach(() => {
      mockLogger = createMockLogger();
      tracker = new FunctionTracker(mockLogger);
    });

    it('should track function execution', async () => {
      const testFunction = vi.fn().mockResolvedValue('result');

      const result = await tracker.track('test-function', testFunction);

      expect(result).toBe('result');
      expect(testFunction).toHaveBeenCalled();
      expect(mockLogger.debug).toHaveBeenCalled();

      const log = mockLogger.logs.find((log) => log.level === 'debug');
      expect((log?.data as MetricLogData).function).toBe('test-function');
      expect((log?.data as MetricLogData).stats?.executions).toBe(1);
    });

    it('should track function errors', async () => {
      const testFunction = vi.fn().mockRejectedValue(new Error('Test error'));

      await expect(
        tracker.track('error-function', testFunction),
      ).rejects.toThrow('Test error');

      expect(mockLogger.error).toHaveBeenCalled();
      const log = mockLogger.logs.find((log) => log.level === 'error');
      expect((log?.data as MetricLogData).error?.message).toBe('Test error');
      expect((log?.data as MetricLogData).stats?.errorRate).toBe(1); // errorRate should be 1 for 1 error out of 1 execution
    });

    it('should accumulate statistics', async () => {
      const testFunction = vi.fn().mockResolvedValue('result');

      await tracker.track('test-function', testFunction);
      await tracker.track('test-function', testFunction);

      const stats = tracker.getStats('test-function');
      expect(stats.executions).toBe(2);
      expect(stats.errors).toBe(0);
      expect(stats.errorRate).toBe(0);
    });

    it('should get all statistics', async () => {
      const fn1 = vi.fn().mockResolvedValue('result1');
      const fn2 = vi.fn().mockResolvedValue('result2');

      await tracker.track('function1', fn1);
      await tracker.track('function2', fn2);

      const allStats = tracker.getStats();
      expect(allStats.function1).toBeDefined();
      expect(allStats.function2).toBeDefined();
      expect(allStats.function1.executions).toBe(1);
      expect(allStats.function2.executions).toBe(1);
    });

    it('should clear statistics', async () => {
      const testFunction = vi.fn().mockResolvedValue('result');

      await tracker.track('test-function', testFunction);

      tracker.clearStats('test-function');

      const stats = tracker.getStats('test-function');
      expect(Object.keys(stats)).toHaveLength(0);
    });

    it('should clear all statistics', async () => {
      const fn1 = vi.fn().mockResolvedValue('result1');
      const fn2 = vi.fn().mockResolvedValue('result2');

      await tracker.track('function1', fn1);
      await tracker.track('function2', fn2);

      tracker.clearStats();

      const allStats = tracker.getStats();
      expect(Object.keys(allStats)).toHaveLength(0);
    });

    it('should log statistics', async () => {
      const testFunction = vi.fn().mockResolvedValue('result');

      await tracker.track('test-function', testFunction);

      tracker.logStats('test-function');

      expect(mockLogger.info).toHaveBeenCalled();
      const log = mockLogger.logs.find(
        (log) =>
          log.level === 'info' &&
          log.message?.includes('Statistics for function'),
      );
      expect((log?.data as MetricLogData).functionStats).toBeDefined();
    });

    it('should log all statistics', async () => {
      const testFunction = vi.fn().mockResolvedValue('result');
      await tracker.track('test-function', testFunction);
      tracker.logStats(); // no arg
      expect(mockLogger.info).toHaveBeenCalledWith(
        expect.any(Object),
        expect.stringContaining('Function execution statistics'),
      );
    });
  });

  describe('utility functions', () => {
    let mockLogger: ReturnType<typeof createMockLogger>;

    beforeEach(() => {
      mockLogger = createMockLogger();
    });

    describe('createPerformanceTimer', () => {
      it('should create PerformanceTimer instance', () => {
        const timer = createPerformanceTimer(mockLogger);

        expect(timer).toBeInstanceOf(PerformanceTimer);
      });
    });

    describe('createMetricsCollector', () => {
      it('should create MetricsCollector instance', () => {
        const collector = createMetricsCollector(mockLogger);

        expect(collector).toBeInstanceOf(MetricsCollector);
      });
    });

    describe('createFunctionTracker', () => {
      it('should create FunctionTracker instance', () => {
        const tracker = createFunctionTracker(mockLogger);

        expect(tracker).toBeInstanceOf(FunctionTracker);
      });
    });

    describe('measureAsync', () => {
      it('should measure async function performance', async () => {
        const asyncFn = async () => {
          await new Promise((resolve) => setTimeout(resolve, 100));
          return 'result';
        };

        const promise = measureAsync(mockLogger, 'test-async', asyncFn);
        vi.advanceTimersByTime(100);
        const result = await promise;

        expect(result).toBe('result');
        expect(mockLogger.info).toHaveBeenCalled();

        const log = mockLogger.logs.find((log) => log.level === 'info');
        expect((log?.data as MetricLogData).measure).toBe('test-async');
        expect((log?.data as MetricLogData).success).toBe(true);
      });

      it('should handle async function errors', async () => {
        const asyncFn = async () => {
          await new Promise((resolve) => setTimeout(resolve, 50));
          throw new Error('Async error');
        };

        const promise = measureAsync(mockLogger, 'test-async-error', asyncFn);
        vi.advanceTimersByTime(50);

        await expect(promise).rejects.toThrow('Async error');

        expect(mockLogger.error).toHaveBeenCalled();
        const log = mockLogger.logs.find((log) => log.level === 'error');
        expect((log?.data as MetricLogData).success).toBe(false);
        expect((log?.data as MetricLogData).error?.message).toBe('Async error');
      });
    });

    describe('measureSync', () => {
      it('should measure sync function performance', () => {
        const syncFn = () => {
          return 'sync result';
        };

        const result = measureSync(mockLogger, 'test-sync', syncFn);

        expect(result).toBe('sync result');
        expect(mockLogger.info).toHaveBeenCalled();

        const log = mockLogger.logs.find((log) => log.level === 'info');
        expect((log?.data as MetricLogData).measure).toBe('test-sync');
        expect((log?.data as MetricLogData).success).toBe(true);
      });

      it('should handle sync function errors', () => {
        const syncFn = () => {
          throw new Error('Sync error');
        };

        expect(() =>
          measureSync(mockLogger, 'test-sync-error', syncFn),
        ).toThrow('Sync error');

        expect(mockLogger.error).toHaveBeenCalled();
        const log = mockLogger.logs.find((log) => log.level === 'error');
        expect((log?.data as MetricLogData).success).toBe(false);
        expect((log?.data as MetricLogData).error?.message).toBe('Sync error');
      });

      it('should use custom log level', () => {
        const syncFn = () => 'result';

        measureSync(mockLogger, 'test-sync-warn', syncFn, 'warn');

        expect(mockLogger.warn).toHaveBeenCalled();
        const log = mockLogger.logs.find((log) => log.level === 'warn');
        expect((log?.data as MetricLogData).measure).toBe('test-sync-warn');
      });
    });
  });
});
