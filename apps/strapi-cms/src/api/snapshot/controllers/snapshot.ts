/**
 * Snapshot Controller
 * Create and manage content snapshots for versioning
 */
import type { Core } from '@strapi/strapi';

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * POST /api/snapshots
   * Create a new snapshot for a page
   */
  async create(ctx) {
    const { pageSlug, channel, version, notes } = ctx.request.body;

    if (!pageSlug || !channel || !version) {
      return ctx.badRequest('pageSlug, channel, and version are required');
    }

    try {
      const deliveryService = strapi.service('api::delivery.delivery');
      const snapshot = await deliveryService.createSnapshot(
        pageSlug,
        channel,
        version,
        notes,
        ctx.state.user?.username || 'system',
      );

      return { data: snapshot };
    } catch (error: any) {
      strapi.log.error('Create snapshot error:', error);
      return ctx.badRequest(error.message || 'Failed to create snapshot');
    }
  },

  /**
   * POST /api/snapshots/:id/rollback
   * Rollback to a specific snapshot
   */
  async rollback(ctx) {
    const { id } = ctx.params;

    try {
      const deliveryService = strapi.service('api::delivery.delivery');
      const snapshot = await deliveryService.rollbackToSnapshot(parseInt(id));

      return {
        data: snapshot,
        message: `Rolled back to version ${snapshot.version}`,
      };
    } catch (error: any) {
      strapi.log.error('Rollback error:', error);
      return ctx.badRequest(error.message || 'Failed to rollback');
    }
  },

  /**
   * GET /api/snapshots/:pageSlug/:channel
   * Get all snapshots for a page
   */
  async findByPage(ctx) {
    const { pageSlug, channel } = ctx.params;

    try {
      const snapshots = await strapi.db
        .query('api::snapshot.snapshot')
        .findMany({
          where: { pageSlug, channel },
          orderBy: { createdAt: 'desc' },
          limit: 50,
        });

      return { data: snapshots };
    } catch (error) {
      strapi.log.error('Find snapshots error:', error);
      return ctx.internalServerError('Failed to fetch snapshots');
    }
  },
});

export default controller;
