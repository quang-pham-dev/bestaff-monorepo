import { createBaseConfig } from '../config';
import { BeStaffLoggerImpl } from '../logger';
import type { LoggerConfig, PerformanceMetrics } from '../types';
import type { Logger as PinoLogger } from 'pino';
import { type Mock, beforeEach, describe, expect, it, vi } from 'vitest';

describe('BeStaffLoggerImpl', () => {
  let pinoLogger: PinoLogger;
  let config: LoggerConfig;
  let logger: BeStaffLoggerImpl;

  beforeEach(() => {
    pinoLogger = {
      trace: vi.fn(),
      debug: vi.fn(),
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
      fatal: vi.fn(),
      child: vi.fn().mockReturnThis(),
      flush: vi.fn(),
      isLevelEnabled: vi.fn(() => true),
      level: 'info',
      levelVal: 30,
      version: '7.0.0',
      bindings: { module: 'test' },
      silent: vi.fn(),
      useLevelLabels: true,
      levels: { values: { info: 30 }, labels: { 30: 'info' } },
      addLevel: vi.fn(() => true),
      serializers: {},
    } as unknown as PinoLogger;
    config = createBaseConfig('mobile', 'development');
    logger = new BeStaffLoggerImpl(pinoLogger, config);
  });

  describe('log levels', () => {
    it('should call pino trace', () => {
      logger.trace('test message');
      expect(pinoLogger.trace).toHaveBeenCalled();
    });

    it('should call pino debug', () => {
      logger.debug('test message');
      expect(pinoLogger.debug).toHaveBeenCalled();
    });

    it('should call pino info', () => {
      logger.info('test message');
      expect(pinoLogger.info).toHaveBeenCalled();
    });

    it('should call pino warn', () => {
      logger.warn('test message');
      expect(pinoLogger.warn).toHaveBeenCalled();
    });

    it('should call pino error', () => {
      logger.error('test message');
      expect(pinoLogger.error).toHaveBeenCalled();
    });

    it('should call pino fatal', () => {
      logger.fatal('test message');
      expect(pinoLogger.fatal).toHaveBeenCalled();
    });
  });

  describe('structured logging', () => {
    it('should log object with message', () => {
      logger.info({ foo: 'bar' }, 'test message');
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({ foo: 'bar' }),
        expect.stringContaining('test message'),
      );
    });

    it('should log object without message', () => {
      logger.info({ foo: 'bar' });
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({ foo: 'bar' }),
      );
    });

    it('should use first arg as message if it is string and no message provided', () => {
      logger.info({ foo: 'bar' }, 'extra message', 'another');
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({ foo: 'bar' }),
        'extra message',
        'another',
      );
    });
  });

  describe('context', () => {
    it('should create new logger with context', () => {
      const loggerWithContext = logger.withContext({ requestId: '123' });
      expect(loggerWithContext).not.toBe(logger);
      loggerWithContext.info('test');
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({ requestId: '123' }),
        expect.any(String),
      );
    });

    it('should handle error context', () => {
      const error = new Error('test error');
      const loggerWithError = logger.withError(error);
      loggerWithError.error('oops');
      expect(pinoLogger.error).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('"message":"test error"'),
        }),
        expect.any(String),
      );
    });

    it('should handle metrics context', () => {
      const metrics: PerformanceMetrics = { duration: 100 };
      const loggerWithMetrics = logger.withMetrics(metrics);
      loggerWithMetrics.info('done');
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({
          metrics: JSON.stringify(metrics),
        }),
        expect.any(String),
      );
    });

    it('should handle request context', () => {
      const loggerWithRequest = logger.withRequest('req-1', 'user-1');
      loggerWithRequest.info('req');
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({ requestId: 'req-1', userId: 'user-1' }),
        expect.any(String),
      );
    });

    it('should clear context', () => {
      const loggerWithContext = logger.withContext({ foo: 'bar' });
      const clearedLogger = loggerWithContext.withClearContext();
      clearedLogger.info('test');
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.not.objectContaining({ foo: 'bar' }),
        expect.any(String),
      );
    });

    it('should return new logger with empty context', () => {
      const loggerWithContext = logger.withContext({ foo: 'bar' });
      const clearedLogger = loggerWithContext.withClearContext();
      const context = clearedLogger.getCurrentContext();
      expect(context).toEqual({});
    });
  });

  describe('performance timers', () => {
    it('should track time', () => {
      vi.useFakeTimers();
      const endTimer = logger.time('test-timer');
      vi.advanceTimersByTime(500);
      endTimer();
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({
          timer: 'test-timer',
          duration: expect.stringContaining('500ms'),
        }),
        expect.stringContaining("Timer 'test-timer' completed"),
      );
      vi.useRealTimers();
    });

    it('should warn if timer not found', () => {
      logger.timeEnd('non-existent');
      expect(pinoLogger.warn).toHaveBeenCalledWith(
        expect.any(Object),
        expect.stringContaining("Timer 'non-existent' not found"),
      );
    });
  });

  describe('child logger', () => {
    it('should create child pino logger', () => {
      const child = logger.child({ module: 'test' });
      expect(pinoLogger.child).toHaveBeenCalledWith({ module: 'test' });
      expect(child).toBeDefined();
    });
  });

  describe('pino properties and methods', () => {
    it('should get/set level', () => {
      expect(logger.level).toBe('info');
      logger.level = 'debug';
      expect(pinoLogger.level).toBe('debug');
    });

    it('should get levelVal', () => {
      expect(logger.levelVal).toBe(30);
    });

    it('should get useLevelLabels', () => {
      pinoLogger.useLevelLabels = true;
      expect(logger.useLevelLabels).toBe(true);
    });

    it('should get levels', () => {
      pinoLogger.levels = { values: { info: 30 }, labels: {} };
      expect(logger.levels).toBeDefined();
    });

    it('should check if level enabled', () => {
      logger.isLevelEnabled('info');
      expect(pinoLogger.isLevelEnabled).toHaveBeenCalledWith('info');
    });

    it('should flush', () => {
      logger.flush();
      expect(pinoLogger.flush).toHaveBeenCalled();
    });

    it('should handle silent', () => {
      pinoLogger.silent = vi.fn();
      logger.silent();
      expect(pinoLogger.silent).toHaveBeenCalled();
    });

    it('should get bindings', () => {
      expect(logger.bindings).toEqual({ module: 'test' });
    });

    it('should get version', () => {
      expect(logger.version).toBe('7.0.0');
    });

    it('should add level', () => {
      (pinoLogger as unknown as { addLevel: Mock }).addLevel = vi.fn(
        () => true,
      );
      const result = logger.addLevel('custom', 35);
      expect(
        (pinoLogger as unknown as { addLevel: Mock }).addLevel,
      ).toHaveBeenCalledWith('custom', 35);
      expect(result).toBe(true);
    });

    it('should get serializers', () => {
      (
        pinoLogger as unknown as { serializers: Record<string, () => object> }
      ).serializers = { req: () => ({}) };
      expect(logger.serializers).toBeDefined();
    });
  });

  describe('additional log methods', () => {
    it('should log request', () => {
      const req = {
        method: 'GET',
        url: '/test',
        headers: { 'user-agent': 'test-agent' },
        ip: '127.0.0.1',
      };
      logger.logRequest(req);
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({
          method: 'GET',
          url: '/test',
          userAgent: 'test-agent',
          ip: '127.0.0.1',
        }),
        expect.stringContaining('GET /test'),
      );
    });

    it('should log response', () => {
      const res = {
        statusCode: 200,
        statusMessage: 'OK',
      };
      logger.logResponse(res, 100);
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({
          statusCode: 200,
          responseTime: '100ms',
        }),
        expect.stringContaining('Response 200'),
      );
    });

    it('should log query', () => {
      logger.logQuery('SELECT * FROM users', 50);
      expect(pinoLogger.debug).toHaveBeenCalledWith(
        expect.objectContaining({
          query: 'SELECT * FROM users',
          queryTime: '50ms',
        }),
        expect.stringContaining('Database query executed'),
      );
    });

    it('should log cache', () => {
      logger.logCache('hit', 'user:1');
      expect(pinoLogger.debug).toHaveBeenCalledWith(
        expect.objectContaining({
          cache: { operation: 'hit', key: 'user:1' },
        }),
        expect.stringContaining('Cache hit: user:1'),
      );
    });

    it('should log api call', () => {
      logger.logApiCall('POST', 'https://api.example.com', 201, 200);
      expect(pinoLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({
          api: expect.objectContaining({
            method: 'POST',
            url: 'https://api.example.com',
            statusCode: 201,
            duration: 200,
          }),
        }),
        expect.stringContaining('API call: POST https://api.example.com 201'),
      );
    });
  });
});
