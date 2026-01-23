/**
 * Delivery Routes
 * Custom routes for channel-aware content delivery
 */
export default {
  routes: [
    {
      method: 'GET',
      path: '/delivery/:channel',
      handler: 'delivery.getChannelPages',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/delivery/:channel/:slug',
      handler: 'delivery.getPage',
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
