/**
 * Delivery Service
 * Business logic for content delivery with snapshot support
 */
import type { Core } from '@strapi/strapi';
import crypto from 'crypto';

const service = ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * Get page content by channel and slug
   * Optionally fetch specific snapshot version
   */
  async getPageContent(
    channel: string,
    slug: string,
    snapshotVersion?: string,
  ) {
    // If specific snapshot version requested
    if (snapshotVersion) {
      const snapshot = await strapi.db.query('api::snapshot.snapshot').findOne({
        where: {
          channel,
          pageSlug: slug,
          version: snapshotVersion,
        },
      });

      if (snapshot) {
        return {
          data: snapshot.data,
          version: snapshot.version,
          hash: snapshot.hash,
          createdAt: snapshot.createdAt,
        };
      }
      return null;
    }

    // Fetch current published page
    const page = await strapi.db.query('api::page.page').findOne({
      where: {
        slug,
        channel,
        status: 'published',
      },
      populate: ['blocks', 'currentSnapshot', 'ogImage'],
    });

    if (!page) {
      return null;
    }

    // Build response data
    const responseData = {
      id: page.id,
      title: page.title,
      slug: page.slug,
      channel: page.channel,
      locale: page.locale,
      seo: {
        title: page.seoTitle || page.title,
        description: page.seoDescription,
        ogImage: page.ogImage?.url,
      },
      blocks:
        page.blocks?.map((block: any) => ({
          id: block.id,
          name: block.name,
          type: block.type,
          props: block.props,
          content: block.content,
          priority: block.priority,
          dataSource: block.dataSource, // For dynamic blocks
        })) || [],
    };

    // Generate hash for caching
    const hash = this.generateHash(responseData);

    return {
      data: responseData,
      version: page.currentSnapshot?.version || 'current',
      hash,
      publishedAt: page.publishedAt,
    };
  },

  /**
   * Get all pages for a channel
   */
  async getChannelPages(channel: string) {
    const pages = await strapi.db.query('api::page.page').findMany({
      where: {
        channel,
        status: 'published',
      },
      select: ['id', 'title', 'slug', 'locale', 'publishedAt'],
      orderBy: { publishedAt: 'desc' },
    });

    return pages;
  },

  /**
   * Create a new snapshot for a page
   */
  async createSnapshot(
    pageSlug: string,
    channel: string,
    version: string,
    notes?: string,
    createdByUser?: string,
  ) {
    // Fetch current page data
    const pageContent = await this.getPageContent(channel, pageSlug);

    if (!pageContent) {
      throw new Error('Page not found');
    }

    const hash = this.generateHash(pageContent.data);

    // Create snapshot
    const snapshot = await strapi.db.query('api::snapshot.snapshot').create({
      data: {
        version,
        hash,
        data: pageContent.data,
        channel,
        pageSlug,
        notes,
        createdByUser,
      },
    });

    // Update page's current snapshot
    await strapi.db.query('api::page.page').update({
      where: { slug: pageSlug, channel },
      data: { currentSnapshot: snapshot.id },
    });

    return snapshot;
  },

  /**
   * Rollback to a specific snapshot
   */
  async rollbackToSnapshot(snapshotId: number) {
    const snapshot = await strapi.db.query('api::snapshot.snapshot').findOne({
      where: { id: snapshotId },
    });

    if (!snapshot) {
      throw new Error('Snapshot not found');
    }

    // Update page's current snapshot
    await strapi.db.query('api::page.page').update({
      where: { slug: snapshot.pageSlug, channel: snapshot.channel },
      data: { currentSnapshot: snapshotId },
    });

    return snapshot;
  },

  /**
   * Generate hash for cache key
   */
  generateHash(data: any): string {
    return crypto
      .createHash('sha256')
      .update(JSON.stringify(data))
      .digest('hex')
      .substring(0, 16);
  },
});

export default service;
