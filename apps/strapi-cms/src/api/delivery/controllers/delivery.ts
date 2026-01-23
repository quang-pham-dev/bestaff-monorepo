/**
 * Delivery Controller
 * Channel-aware content delivery API
 */
import type { Core } from '@strapi/strapi';

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * GET /api/delivery/:channel/:slug
   * Get page content by channel and slug with caching headers
   */
  async getPage(ctx) {
    const { channel, slug } = ctx.params;
    const { snapshot: snapshotVersion } = ctx.query;

    try {
      // Validate channel
      const validChannels = ['marketing', 'members', 'mobile'];
      if (!validChannels.includes(channel)) {
        return ctx.badRequest('Invalid channel');
      }

      // Get delivery service
      const deliveryService = strapi.service('api::delivery.delivery');

      // Fetch page content
      const result = await deliveryService.getPageContent(
        channel,
        slug,
        snapshotVersion,
      );

      if (!result) {
        return ctx.notFound('Page not found');
      }

      // Set cache headers with snapshot hash
      if (result.hash) {
        ctx.set('ETag', result.hash);
        ctx.set(
          'Cache-Control',
          'public, max-age=3600, stale-while-revalidate=86400',
        );
      }

      return result;
    } catch (error) {
      strapi.log.error('Delivery error:', error);
      return ctx.internalServerError('Failed to fetch page content');
    }
  },

  /**
   * GET /api/delivery/:channel
   * Get all pages for a channel
   */
  async getChannelPages(ctx) {
    const { channel } = ctx.params;

    try {
      const validChannels = ['marketing', 'members', 'mobile'];
      if (!validChannels.includes(channel)) {
        return ctx.badRequest('Invalid channel');
      }

      const deliveryService = strapi.service('api::delivery.delivery');
      const pages = await deliveryService.getChannelPages(channel);

      ctx.set('Cache-Control', 'public, max-age=300');

      return { data: pages };
    } catch (error) {
      strapi.log.error('Channel pages error:', error);
      return ctx.internalServerError('Failed to fetch channel pages');
    }
  },
});

export default controller;
