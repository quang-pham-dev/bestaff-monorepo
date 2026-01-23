/**
 * Snapshot Routes
 * Custom routes for snapshot management
 */
export default {
  routes: [
    {
      method: 'POST',
      path: '/snapshots',
      handler: 'snapshot.create',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/snapshots/:id/rollback',
      handler: 'snapshot.rollback',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/snapshots/:pageSlug/:channel',
      handler: 'snapshot.findByPage',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};
