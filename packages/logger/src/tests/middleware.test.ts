import {
  HttpLoggerMiddleware,
  type Request,
  type Response,
  createHttpMiddleware,
  expressMiddleware,
  fastifyPlugin,
  nextjsMiddleware,
  pinoHttpMiddleware,
} from '../middleware';
import type { LogContext } from '../types';
import { type Mock, beforeEach, describe, expect, it, vi } from 'vitest';

// Helper interface for serialized data in tests
interface SerializedData {
  id?: string;
  method?: string;
  url?: string;
  headers: Record<string, string>;
  query?: Record<string, unknown>;
  params?: Record<string, unknown>;
  remoteAddress?: string;
  remotePort?: number;
  statusCode?: number;
  statusMessage?: string;
}

const { mockLogger } = vi.hoisted(() => ({
  mockLogger: {
    info: vi.fn(),
    debug: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
    child: vi.fn().mockReturnThis(),
    withContext: vi.fn().mockReturnThis(),
    logRequest: vi.fn(),
    logResponse: vi.fn(),
    level: 'info',
    levelVal: 30,
    levels: {
      values: {
        info: 30,
        error: 50,
        warn: 40,
        debug: 20,
        trace: 10,
        fatal: 60,
      },
      labels: {
        10: 'trace',
        20: 'debug',
        30: 'info',
        40: 'warn',
        50: 'error',
        60: 'fatal',
      },
    },
    isLevelEnabled: vi.fn(() => true),
  },
}));

vi.mock('../factory', async () => {
  const actual = await vi.importActual<Record<string, unknown>>('../factory');
  return {
    ...actual,
    createLogger: () => mockLogger,
  };
});

describe('HttpLoggerMiddleware', () => {
  let middleware: HttpLoggerMiddleware;

  beforeEach(() => {
    vi.clearAllMocks();
    middleware = new HttpLoggerMiddleware('mobile', 'development');
  });

  describe('express()', () => {
    it('should call next and log request/response', () => {
      const req = {
        method: 'GET',
        url: '/test',
        headers: {},
      } as unknown as Request;
      const res = {
        setHeader: vi.fn(),
        on: vi.fn((_event: string, cb: () => void) => {
          if (_event === 'finish') {
            // we will trigger this manually in the test
            cb();
          }
        }),
        statusCode: 200,
      } as unknown as Response;
      const next = vi.fn();

      middleware.express()(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(mockLogger.withContext).toHaveBeenCalled();
      expect(req.logger).toBeDefined();
      expect(res.setHeader).toHaveBeenCalledWith(
        'x-request-id',
        expect.any(String),
      );

      // Simulate response finish
      const finishCb = (res.on as Mock).mock.calls.find(
        (call: unknown[]) => (call[0] as string) === 'finish',
      )?.[1] as (() => void) | undefined;
      finishCb?.();
      expect(mockLogger.info).toHaveBeenCalledWith(
        expect.objectContaining({ response: expect.any(Object) }),
        expect.any(String),
      );
    });

    it('should redact sensitive query and params', () => {
      const req = {
        method: 'GET',
        url: '/secure',
        headers: {},
        query: { token: 'secret-token', q: 'search' },
        params: { password: 'super-secret', id: '42' },
      } as unknown as Request;
      const res = {
        setHeader: vi.fn(),
        on: vi.fn(),
      } as unknown as Response;
      const next = vi.fn();

      middleware.express()(req, res, next);

      const [logData] = (mockLogger.info as Mock).mock.calls[0] as [
        {
          request: {
            query: Record<string, unknown>;
            params: Record<string, unknown>;
          };
        },
      ];
      expect(logData.request.query).toEqual({
        token: '[REDACTED]',
        q: 'search',
      });
      expect(logData.request.params).toEqual({
        password: '[REDACTED]',
        id: '42',
      });
    });

    it('should redact nested sensitive fields in query', () => {
      const req = {
        method: 'GET',
        url: '/nested',
        headers: {},
        query: {
          user: { access_token: 'token', id: '1' },
          list: [{ refreshToken: 'secret' }, { value: 'ok' }],
        },
      } as unknown as Request;
      const res = {
        setHeader: vi.fn(),
        on: vi.fn(),
      } as unknown as Response;
      const next = vi.fn();

      middleware.express()(req, res, next);

      const [logData] = (mockLogger.info as Mock).mock.calls[0] as [
        { request: { query: Record<string, unknown> } },
      ];
      expect(logData.request.query).toEqual({
        user: { access_token: '[REDACTED]', id: '1' },
        list: [{ refreshToken: '[REDACTED]' }, { value: 'ok' }],
      });
    });

    it('should handle errors', () => {
      const req = {
        method: 'GET',
        url: '/error',
        headers: {},
      } as unknown as Request;
      const res = {
        setHeader: vi.fn(),
        on: vi.fn(),
        statusCode: 500,
      } as unknown as Response;
      const next = vi.fn();
      middleware.express()(req, res, next);

      const errorCb = (res.on as Mock).mock.calls.find(
        (call: unknown[]) => (call[0] as string) === 'error',
      )![1];
      errorCb(new Error('Test Error'));

      expect(mockLogger.error).toHaveBeenCalledWith(
        expect.objectContaining({ error: expect.any(Object) }),
        expect.any(String),
      );
    });

    it('should skip if disabled', () => {
      middleware.updateOptions({ enabled: false });
      const req = { method: 'GET' } as unknown as Request;
      const res = {} as unknown as Response;
      const next = vi.fn();
      middleware.express()(req, res, next);
      expect(next).toHaveBeenCalled();
      expect(mockLogger.withContext).not.toHaveBeenCalled();
    });

    it('should handle request without headers', () => {
      const req = {
        method: 'GET',
        url: '/no-headers',
      } as unknown as Request;
      const res = {
        setHeader: vi.fn(),
        on: vi.fn(),
      } as unknown as Response;
      const next = vi.fn();

      middleware.express()(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.headers).toEqual({ 'x-request-id': expect.any(String) });
    });
  });

  describe('pinoHttp()', () => {
    it('should return pino-http middleware', () => {
      const ph = middleware.pinoHttp();
      expect(ph).toBeDefined();
      expect(typeof ph).toBe('function');
    });

    it('should use custom serializers', () => {
      middleware.updateOptions({
        serializers: {
          req: (req: unknown) => ({ customId: (req as { id: string }).id }),
          res: (res: unknown) => ({
            customStatus: (res as { statusCode: number }).statusCode,
          }),
        },
      });
      const ph = middleware.pinoHttp();
      expect(ph).toBeDefined();
    });

    it('should serialize request with all fields', () => {
      const req = {
        id: 'req-123',
        method: 'GET',
        url: '/test',
        headers: { 'content-type': 'application/json' },
        query: { page: '1' },
        params: { id: '123' },
        remoteAddress: '127.0.0.1',
        remotePort: 8080,
      };
      const serializer = (
        middleware as unknown as {
          requestSerializer: (req: unknown) => SerializedData;
        }
      ).requestSerializer;
      const serialized = serializer.call(middleware, req);
      expect(serialized.id).toBe('req-123');
      expect(serialized.method).toBe('GET');
      expect(serialized.url).toBe('/test');
      expect(serialized.headers).toEqual({
        'content-type': 'application/json',
      });
      expect(serialized.query).toEqual({ page: '1' });
      expect(serialized.params).toEqual({ id: '123' });
      expect(serialized.remoteAddress).toBe('127.0.0.1');
      expect(serialized.remotePort).toBe(8080);
    });

    it('should sanitize sensitive headers in request serializer', () => {
      const req = {
        id: 'req-123',
        method: 'POST',
        url: '/login',
        headers: {
          'content-type': 'application/json',
          authorization: 'Bearer token123',
          'x-api-key': 'secret-key',
        },
      };
      const serializer = (
        middleware as unknown as {
          requestSerializer: (req: unknown) => SerializedData;
        }
      ).requestSerializer;
      const serialized = serializer.call(middleware, req);
      expect(serialized.headers.authorization).toBe('[REDACTED]');
      expect(serialized.headers['x-api-key']).toBe('[REDACTED]');
      expect(serialized.headers['content-type']).toBe('application/json');
    });

    it('should serialize response with all fields', () => {
      const res = {
        statusCode: 200,
        statusMessage: 'OK',
        getHeaders: () => ({
          'content-type': 'application/json',
          'set-cookie': 'session=abc123',
        }),
      };
      const serializer = (
        middleware as unknown as {
          responseSerializer: (res: unknown) => SerializedData;
        }
      ).responseSerializer;
      const serialized = serializer.call(middleware, res);
      expect(serialized.statusCode).toBe(200);
      expect(serialized.statusMessage).toBe('OK');
      expect(serialized.headers['content-type']).toBe('application/json');
      expect(serialized.headers['set-cookie']).toBe('[REDACTED]');
    });
  });

  describe('fastify()', () => {
    it('should add hooks to fastify instance', async () => {
      const fastify = {
        addHook: vi.fn(),
      } as unknown as Record<string, unknown>;
      await middleware.fastify()(fastify);
      expect(fastify.addHook).toHaveBeenCalledWith(
        'onRequest',
        expect.any(Function),
      );
      expect(fastify.addHook).toHaveBeenCalledWith(
        'onResponse',
        expect.any(Function),
      );
      expect(fastify.addHook).toHaveBeenCalledWith(
        'onError',
        expect.any(Function),
      );
    });

    it('should handle fastify hooks', async () => {
      const fastify = { addHook: vi.fn() } as unknown as Record<
        string,
        unknown
      >;
      await middleware.fastify()(fastify);

      const onRequest = (fastify.addHook as Mock).mock.calls.find(
        (c: unknown[]) => (c[0] as string) === 'onRequest',
      )![1];
      const onResponse = (fastify.addHook as Mock).mock.calls.find(
        (c: unknown[]) => (c[0] as string) === 'onResponse',
      )![1];
      const onError = (fastify.addHook as Mock).mock.calls.find(
        (c: unknown[]) => (c[0] as string) === 'onError',
      )![1];

      const request = {
        method: 'GET',
        url: '/',
        headers: {},
      } as unknown as Request & { logger?: unknown };
      const reply = { header: vi.fn() } as unknown as Response;

      await onRequest(request, reply);
      expect(request.logger).toBeDefined();

      await onResponse(request, reply);
      expect(mockLogger.info).toHaveBeenCalled();

      await onError(request, reply, new Error('Fastify Error'));
      expect(mockLogger.error).toHaveBeenCalled();
    });
  });

  describe('nextjs()', () => {
    it('should log request and response for nextjs', () => {
      const req = { method: 'GET', url: '/next', headers: {} } as Request;
      const res = {
        setHeader: vi.fn(),
        on: vi.fn(),
        statusCode: 200,
      } as unknown as Response;
      const next = vi.fn();

      // Use type assertion to bypass strict Request/IncomingMessage compatibility
      (
        middleware.nextjs() as (
          req: unknown,
          res: unknown,
          next: () => void,
        ) => void
      )(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.logger).toBeDefined();

      const finishCb = (res.on as Mock).mock.calls.find(
        (call: unknown[]) => (call[0] as string) === 'finish',
      )?.[1] as (() => void) | undefined;
      finishCb?.();
      expect(mockLogger.info).toHaveBeenCalled();
    });
  });

  describe('generic()', () => {
    it('should return express middleware', () => {
      const generic = middleware.generic();
      expect(generic).toBeDefined();
    });
  });

  describe('static methods', () => {
    it('runWithContext should run with context', () => {
      const context = { requestId: 'ctx-1' };
      const result = HttpLoggerMiddleware.runWithContext(
        context as unknown as LogContext,
        () => {
          return HttpLoggerMiddleware.getCurrentContext();
        },
      );
      expect(result).toEqual(context);
    });
  });

  describe('Factories', () => {
    it('createHttpMiddleware should return instance', () => {
      expect(createHttpMiddleware('mobile')).toBeInstanceOf(
        HttpLoggerMiddleware,
      );
    });
    it('expressMiddleware should return function', () => {
      expect(typeof expressMiddleware('mobile')).toBe('function');
    });
    it('fastifyPlugin should return function', () => {
      expect(typeof fastifyPlugin('mobile')).toBe('function');
    });
    it('nextjsMiddleware should return function', () => {
      expect(typeof nextjsMiddleware('mobile')).toBe('function');
    });
    it('pinoHttpMiddleware should return function', () => {
      expect(typeof pinoHttpMiddleware('mobile')).toBe('function');
    });
  });
});
