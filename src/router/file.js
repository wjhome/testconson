export const fileRoutes = [
  {
    path: 'files',
    component: () => import('../pages/FileListPage.vue'),
  },
  {
    path: 'files/:id',
    component: () => import('../pages/FileDetailPage.vue'),
  },
  {
    path: 'files/:id/:action',
    component: () => import('../pages/FileDetailPage.vue'),
  },
];
