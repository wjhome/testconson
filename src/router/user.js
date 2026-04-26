export const userRoutes = [
  {
    path: 'users',
    component: () => import('../pages/UserListPage.vue'),
  },
  {
    path: 'users/:id',
    component: () => import('../pages/UserDetailPage.vue'),
  },
  {
    path: 'users/:id/:action',
    component: () => import('../pages/UserDetailPage.vue'),
  },
];
