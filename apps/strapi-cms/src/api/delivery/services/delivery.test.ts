import deliveryServiceFactory from './delivery';
import crypto from 'crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Mock crypto module
vi.mock('crypto', () => ({
  default: {
    createHash: vi.fn(() => ({
      update: vi.fn().mockReturnThis(),
      digest: vi.fn(() => 'abcdef1234567890abcdef1234567890'),
    })),
  },
}));

describe('Delivery Service', () => {
  let mockStrapi: any;
  let deliveryService: any;

  beforeEach(() => {
    mockStrapi = {
      db: {
        query: vi.fn(() => ({
          findOne: vi.fn(),
          findMany: vi.fn(),
          create: vi.fn(),
          update: vi.fn(),
        })),
      },
    };
    deliveryService = deliveryServiceFactory({ strapi: mockStrapi });
  });

  describe('getPageContent', () => {
    it('should return snapshot data when snapshotVersion is provided', async () => {
      const mockSnapshot = {
        data: { title: 'Test Page' },
        version: 'v1.0',
        hash: 'abc123',
        createdAt: new Date(),
      };

      mockStrapi.db.query.mockReturnValue({
        findOne: vi.fn().mockResolvedValue(mockSnapshot),
      });

      const result = await deliveryService.getPageContent(
        'marketing',
        'test-page',
        'v1.0',
      );

      expect(result).toEqual({
        data: mockSnapshot.data,
        version: mockSnapshot.version,
        hash: mockSnapshot.hash,
        createdAt: mockSnapshot.createdAt,
      });
    });

    it('should return null when snapshot is not found', async () => {
      mockStrapi.db.query.mockReturnValue({
        findOne: vi.fn().mockResolvedValue(null),
      });

      const result = await deliveryService.getPageContent(
        'marketing',
        'test-page',
        'v1.0',
      );

      expect(result).toBeNull();
    });

    it('should return current page data when no snapshotVersion provided', async () => {
      const mockPage = {
        id: 1,
        title: 'Test Page',
        slug: 'test-page',
        channel: 'marketing',
        locale: 'en',
        seoTitle: 'SEO Title',
        seoDescription: 'SEO Description',
        ogImage: { url: 'https://example.com/og.jpg' },
        blocks: [
          {
            id: 1,
            name: 'hero',
            type: 'hero-block',
            props: { title: 'Hero' },
            content: 'Hero content',
            priority: 1,
            dataSource: null,
          },
        ],
        currentSnapshot: { version: 'v1.0' },
        publishedAt: new Date(),
      };

      mockStrapi.db.query.mockReturnValue({
        findOne: vi.fn().mockResolvedValue(mockPage),
      });

      const result = await deliveryService.getPageContent(
        'marketing',
        'test-page',
      );

      expect(result).toEqual({
        data: {
          id: 1,
          title: 'Test Page',
          slug: 'test-page',
          channel: 'marketing',
          locale: 'en',
          seo: {
            title: 'SEO Title',
            description: 'SEO Description',
            ogImage: 'https://example.com/og.jpg',
          },
          blocks: [
            {
              id: 1,
              name: 'hero',
              type: 'hero-block',
              props: { title: 'Hero' },
              content: 'Hero content',
              priority: 1,
              dataSource: null,
            },
          ],
        },
        version: 'v1.0',
        hash: 'abcdef1234567890',
        publishedAt: mockPage.publishedAt,
      });
    });

    it('should return null when page is not found', async () => {
      mockStrapi.db.query.mockReturnValue({
        findOne: vi.fn().mockResolvedValue(null),
      });

      const result = await deliveryService.getPageContent(
        'marketing',
        'non-existent',
      );

      expect(result).toBeNull();
    });
  });

  describe('getChannelPages', () => {
    it('should return pages for a channel', async () => {
      const mockPages = [
        {
          id: 1,
          title: 'Page 1',
          slug: 'page-1',
          locale: 'en',
          publishedAt: new Date(),
        },
        {
          id: 2,
          title: 'Page 2',
          slug: 'page-2',
          locale: 'en',
          publishedAt: new Date(),
        },
      ];

      mockStrapi.db.query.mockReturnValue({
        findMany: vi.fn().mockResolvedValue(mockPages),
      });

      const result = await deliveryService.getChannelPages('marketing');

      expect(result).toEqual(mockPages);
      expect(mockStrapi.db.query).toHaveBeenCalledWith('api::page.page');
    });
  });

  describe('createSnapshot', () => {
    it('should create a snapshot successfully', async () => {
      const mockPageContent = {
        data: { title: 'Test Page' },
        version: 'current',
        hash: 'existing-hash',
      };

      const mockSnapshot = {
        id: 1,
        version: 'v1.0',
        hash: 'abcdef1234567890',
        data: mockPageContent.data,
        channel: 'marketing',
        pageSlug: 'test-page',
      };

      // Mock getPageContent method
      deliveryService.getPageContent = vi
        .fn()
        .mockResolvedValue(mockPageContent);

      mockStrapi.db.query.mockImplementation((entity) => {
        if (entity === 'api::snapshot.snapshot') {
          return {
            create: vi.fn().mockResolvedValue(mockSnapshot),
          };
        }
        if (entity === 'api::page.page') {
          return {
            update: vi.fn().mockResolvedValue({}),
          };
        }
      });

      const result = await deliveryService.createSnapshot(
        'test-page',
        'marketing',
        'v1.0',
        'Test snapshot',
        'admin',
      );

      expect(result).toEqual(mockSnapshot);
      expect(deliveryService.getPageContent).toHaveBeenCalledWith(
        'marketing',
        'test-page',
      );
    });

    it('should throw error when page not found', async () => {
      deliveryService.getPageContent = vi.fn().mockResolvedValue(null);

      await expect(
        deliveryService.createSnapshot('non-existent', 'marketing', 'v1.0'),
      ).rejects.toThrow('Page not found');
    });
  });

  describe('rollbackToSnapshot', () => {
    it('should rollback to snapshot successfully', async () => {
      const mockSnapshot = {
        id: 1,
        version: 'v1.0',
        pageSlug: 'test-page',
        channel: 'marketing',
      };

      mockStrapi.db.query.mockImplementation((entity) => {
        if (entity === 'api::snapshot.snapshot') {
          return {
            findOne: vi.fn().mockResolvedValue(mockSnapshot),
          };
        }
        if (entity === 'api::page.page') {
          return {
            update: vi.fn().mockResolvedValue({}),
          };
        }
      });

      const result = await deliveryService.rollbackToSnapshot(1);

      expect(result).toEqual(mockSnapshot);
    });

    it('should throw error when snapshot not found', async () => {
      mockStrapi.db.query.mockReturnValue({
        findOne: vi.fn().mockResolvedValue(null),
      });

      await expect(deliveryService.rollbackToSnapshot(999)).rejects.toThrow(
        'Snapshot not found',
      );
    });
  });

  describe('generateHash', () => {
    it('should generate hash for data', () => {
      const mockData = { title: 'Test' };
      const result = deliveryService.generateHash(mockData);

      expect(result).toBe('abcdef1234567890');
      expect(crypto.createHash).toHaveBeenCalledWith('sha256');
    });
  });
});
