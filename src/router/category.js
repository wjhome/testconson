export const categoryRoutes = [
  {
    path: 'categories',
    component: () => import('../pages/CategoryListPage.vue'),
  },
  {
    path: 'categories/:id',
    component: () => import('../pages/CategoryDetailPage.vue'),
  },
  {
    path: 'categories/:id/:action',
    component: () => import('../pages/CategoryDetailPage.vue'),
  },
];
