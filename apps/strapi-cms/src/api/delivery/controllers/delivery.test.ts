import deliveryControllerFactory from './delivery';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('Delivery Controller', () => {
  let mockStrapi: any;
  let mockDeliveryService: any;
  let deliveryController: any;
  let mockCtx: any;

  beforeEach(() => {
    mockDeliveryService = {
      getPageContent: vi.fn(),
      getChannelPages: vi.fn(),
    };

    mockStrapi = {
      service: vi.fn().mockReturnValue(mockDeliveryService),
      log: {
        error: vi.fn(),
      },
    };

    mockCtx = {
      params: {},
      query: {},
      set: vi.fn(),
      badRequest: vi.fn((message) => ({ error: message, status: 400 })),
      notFound: vi.fn((message) => ({ error: message, status: 404 })),
      internalServerError: vi.fn((message) => ({
        error: message,
        status: 500,
      })),
    };

    deliveryController = deliveryControllerFactory({ strapi: mockStrapi });
  });

  describe('getPage', () => {
    beforeEach(() => {
      mockCtx.params = { channel: 'marketing', slug: 'test-page' };
      mockCtx.query = {};
    });

    it('should return page content successfully', async () => {
      const mockResult = {
        data: { title: 'Test Page' },
        version: 'v1.0',
        hash: 'abc123',
        publishedAt: new Date(),
      };

      mockDeliveryService.getPageContent.mockResolvedValue(mockResult);

      const result = await deliveryController.getPage(mockCtx);

      expect(result).toEqual(mockResult);
      expect(mockDeliveryService.getPageContent).toHaveBeenCalledWith(
        'marketing',
        'test-page',
        undefined,
      );
      expect(mockCtx.set).toHaveBeenCalledWith('ETag', 'abc123');
      expect(mockCtx.set).toHaveBeenCalledWith(
        'Cache-Control',
        'public, max-age=3600, stale-while-revalidate=86400',
      );
    });

    it('should return page content with snapshot version', async () => {
      mockCtx.query = { snapshot: 'v2.0' };
      const mockResult = {
        data: { title: 'Test Page' },
        version: 'v2.0',
        hash: 'def456',
      };

      mockDeliveryService.getPageContent.mockResolvedValue(mockResult);

      const result = await deliveryController.getPage(mockCtx);

      expect(mockDeliveryService.getPageContent).toHaveBeenCalledWith(
        'marketing',
        'test-page',
        'v2.0',
      );
      expect(result).toEqual(mockResult);
    });

    it('should return bad request for invalid channel', async () => {
      mockCtx.params.channel = 'invalid-channel';

      const result = await deliveryController.getPage(mockCtx);

      expect(mockCtx.badRequest).toHaveBeenCalledWith('Invalid channel');
      expect(result).toEqual({ error: 'Invalid channel', status: 400 });
    });

    it('should return not found when page does not exist', async () => {
      mockDeliveryService.getPageContent.mockResolvedValue(null);

      const result = await deliveryController.getPage(mockCtx);

      expect(mockCtx.notFound).toHaveBeenCalledWith('Page not found');
      expect(result).toEqual({ error: 'Page not found', status: 404 });
    });

    it('should handle service errors', async () => {
      mockDeliveryService.getPageContent.mockRejectedValue(
        new Error('Database error'),
      );

      const result = await deliveryController.getPage(mockCtx);

      expect(mockStrapi.log.error).toHaveBeenCalledWith(
        'Delivery error:',
        expect.any(Error),
      );
      expect(mockCtx.internalServerError).toHaveBeenCalledWith(
        'Failed to fetch page content',
      );
      expect(result).toEqual({
        error: 'Failed to fetch page content',
        status: 500,
      });
    });

    it('should not set cache headers when no hash is provided', async () => {
      const mockResult = {
        data: { title: 'Test Page' },
        version: 'v1.0',
        hash: null,
      };

      mockDeliveryService.getPageContent.mockResolvedValue(mockResult);

      await deliveryController.getPage(mockCtx);

      expect(mockCtx.set).not.toHaveBeenCalled();
    });
  });

  describe('getChannelPages', () => {
    beforeEach(() => {
      mockCtx.params = { channel: 'marketing' };
    });

    it('should return channel pages successfully', async () => {
      const mockPages = [
        { id: 1, title: 'Page 1', slug: 'page-1' },
        { id: 2, title: 'Page 2', slug: 'page-2' },
      ];

      mockDeliveryService.getChannelPages.mockResolvedValue(mockPages);

      const result = await deliveryController.getChannelPages(mockCtx);

      expect(result).toEqual({ data: mockPages });
      expect(mockDeliveryService.getChannelPages).toHaveBeenCalledWith(
        'marketing',
      );
      expect(mockCtx.set).toHaveBeenCalledWith(
        'Cache-Control',
        'public, max-age=300',
      );
    });

    it('should return bad request for invalid channel', async () => {
      mockCtx.params.channel = 'invalid-channel';

      const result = await deliveryController.getChannelPages(mockCtx);

      expect(mockCtx.badRequest).toHaveBeenCalledWith('Invalid channel');
      expect(result).toEqual({ error: 'Invalid channel', status: 400 });
    });

    it('should handle service errors', async () => {
      mockDeliveryService.getChannelPages.mockRejectedValue(
        new Error('Database error'),
      );

      const result = await deliveryController.getChannelPages(mockCtx);

      expect(mockStrapi.log.error).toHaveBeenCalledWith(
        'Channel pages error:',
        expect.any(Error),
      );
      expect(mockCtx.internalServerError).toHaveBeenCalledWith(
        'Failed to fetch channel pages',
      );
      expect(result).toEqual({
        error: 'Failed to fetch channel pages',
        status: 500,
      });
    });

    it('should validate all valid channels', async () => {
      const validChannels = ['marketing', 'members', 'mobile'];

      for (const channel of validChannels) {
        mockCtx.params.channel = channel;
        mockDeliveryService.getChannelPages.mockResolvedValue([]);

        const result = await deliveryController.getChannelPages(mockCtx);

        expect(mockCtx.badRequest).not.toHaveBeenCalled();
        expect(result).toEqual({ data: [] });
      }
    });
  });
});
