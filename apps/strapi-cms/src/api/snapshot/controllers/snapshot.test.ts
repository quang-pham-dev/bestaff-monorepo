import snapshotControllerFactory from './snapshot';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('Snapshot Controller', () => {
  let mockStrapi: any;
  let mockDeliveryService: any;
  let snapshotController: any;
  let mockCtx: any;

  beforeEach(() => {
    mockDeliveryService = {
      createSnapshot: vi.fn(),
      rollbackToSnapshot: vi.fn(),
    };

    mockStrapi = {
      service: vi.fn().mockReturnValue(mockDeliveryService),
      db: {
        query: vi.fn().mockReturnValue({
          findMany: vi.fn(),
        }),
      },
      log: {
        error: vi.fn(),
      },
    };

    mockCtx = {
      params: {},
      request: { body: {} },
      state: { user: { username: 'testuser' } },
      badRequest: vi.fn((message) => ({ error: message, status: 400 })),
      internalServerError: vi.fn((message) => ({
        error: message,
        status: 500,
      })),
    };

    snapshotController = snapshotControllerFactory({ strapi: mockStrapi });
  });

  describe('create', () => {
    it('should create snapshot successfully', async () => {
      mockCtx.request.body = {
        pageSlug: 'test-page',
        channel: 'marketing',
        version: 'v1.0',
        notes: 'Test snapshot',
      };

      const mockSnapshot = {
        id: 1,
        version: 'v1.0',
        pageSlug: 'test-page',
        channel: 'marketing',
        notes: 'Test snapshot',
      };

      mockDeliveryService.createSnapshot.mockResolvedValue(mockSnapshot);

      const result = await snapshotController.create(mockCtx);

      expect(result).toEqual({ data: mockSnapshot });
      expect(mockDeliveryService.createSnapshot).toHaveBeenCalledWith(
        'test-page',
        'marketing',
        'v1.0',
        'Test snapshot',
        'testuser',
      );
    });

    it('should return bad request when required fields are missing', async () => {
      mockCtx.request.body = {
        pageSlug: 'test-page',
        // Missing channel and version
      };

      const result = await snapshotController.create(mockCtx);

      expect(mockCtx.badRequest).toHaveBeenCalledWith(
        'pageSlug, channel, and version are required',
      );
      expect(result).toEqual({
        error: 'pageSlug, channel, and version are required',
        status: 400,
      });
    });

    it('should handle service errors', async () => {
      mockCtx.request.body = {
        pageSlug: 'test-page',
        channel: 'marketing',
        version: 'v1.0',
      };

      mockDeliveryService.createSnapshot.mockRejectedValue(
        new Error('Page not found'),
      );

      const result = await snapshotController.create(mockCtx);

      expect(mockStrapi.log.error).toHaveBeenCalledWith(
        'Create snapshot error:',
        expect.any(Error),
      );
      expect(mockCtx.badRequest).toHaveBeenCalledWith('Page not found');
    });

    it('should use system as default user when no user is present', async () => {
      mockCtx.state.user = null;
      mockCtx.request.body = {
        pageSlug: 'test-page',
        channel: 'marketing',
        version: 'v1.0',
      };

      const mockSnapshot = { id: 1 };
      mockDeliveryService.createSnapshot.mockResolvedValue(mockSnapshot);

      await snapshotController.create(mockCtx);

      expect(mockDeliveryService.createSnapshot).toHaveBeenCalledWith(
        'test-page',
        'marketing',
        'v1.0',
        undefined,
        'system',
      );
    });
  });

  describe('rollback', () => {
    it('should rollback to snapshot successfully', async () => {
      mockCtx.params = { id: '1' };

      const mockSnapshot = {
        id: 1,
        version: 'v1.0',
        pageSlug: 'test-page',
        channel: 'marketing',
      };

      mockDeliveryService.rollbackToSnapshot.mockResolvedValue(mockSnapshot);

      const result = await snapshotController.rollback(mockCtx);

      expect(result).toEqual({
        data: mockSnapshot,
        message: 'Rolled back to version v1.0',
      });
      expect(mockDeliveryService.rollbackToSnapshot).toHaveBeenCalledWith(1);
    });

    it('should handle service errors', async () => {
      mockCtx.params = { id: '999' };

      mockDeliveryService.rollbackToSnapshot.mockRejectedValue(
        new Error('Snapshot not found'),
      );

      const result = await snapshotController.rollback(mockCtx);

      expect(mockStrapi.log.error).toHaveBeenCalledWith(
        'Rollback error:',
        expect.any(Error),
      );
      expect(mockCtx.badRequest).toHaveBeenCalledWith('Snapshot not found');
    });

    it('should parse string id to integer', async () => {
      mockCtx.params = { id: '123' };
      const mockSnapshot = { id: 123, version: 'v2.0' };

      mockDeliveryService.rollbackToSnapshot.mockResolvedValue(mockSnapshot);

      await snapshotController.rollback(mockCtx);

      expect(mockDeliveryService.rollbackToSnapshot).toHaveBeenCalledWith(123);
    });
  });

  describe('findByPage', () => {
    it('should return snapshots for a page', async () => {
      mockCtx.params = { pageSlug: 'test-page', channel: 'marketing' };

      const mockSnapshots = [
        {
          id: 1,
          version: 'v2.0',
          pageSlug: 'test-page',
          channel: 'marketing',
          createdAt: new Date(),
        },
        {
          id: 2,
          version: 'v1.0',
          pageSlug: 'test-page',
          channel: 'marketing',
          createdAt: new Date(),
        },
      ];

      mockStrapi.db.query.mockReturnValue({
        findMany: vi.fn().mockResolvedValue(mockSnapshots),
      });

      const result = await snapshotController.findByPage(mockCtx);

      expect(result).toEqual({ data: mockSnapshots });
      expect(mockStrapi.db.query).toHaveBeenCalledWith(
        'api::snapshot.snapshot',
      );
    });

    it('should handle database errors', async () => {
      mockCtx.params = { pageSlug: 'test-page', channel: 'marketing' };

      mockStrapi.db.query.mockReturnValue({
        findMany: vi.fn().mockRejectedValue(new Error('Database error')),
      });

      const result = await snapshotController.findByPage(mockCtx);

      expect(mockStrapi.log.error).toHaveBeenCalledWith(
        'Find snapshots error:',
        expect.any(Error),
      );
      expect(mockCtx.internalServerError).toHaveBeenCalledWith(
        'Failed to fetch snapshots',
      );
      expect(result).toEqual({
        error: 'Failed to fetch snapshots',
        status: 500,
      });
    });

    it('should query with correct parameters', async () => {
      mockCtx.params = { pageSlug: 'about', channel: 'members' };

      const mockQuery = {
        findMany: vi.fn().mockResolvedValue([]),
      };
      mockStrapi.db.query.mockReturnValue(mockQuery);

      await snapshotController.findByPage(mockCtx);

      expect(mockQuery.findMany).toHaveBeenCalledWith({
        where: { pageSlug: 'about', channel: 'members' },
        orderBy: { createdAt: 'desc' },
        limit: 50,
      });
    });
  });
});
