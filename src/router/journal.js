export const journalRoutes = [
  {
    path: 'journals',
    component: () => import('../pages/JournalListPage.vue'),
  },
  {
    path: 'journals/:id',
    component: () => import('../pages/JournalDetailPage.vue'),
  },
  {
    path: 'journals/:id/:action',
    component: () => import('../pages/JournalDetailPage.vue'),
  },
];
