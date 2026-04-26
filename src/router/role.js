export const roleRoutes = [
  {
    path: 'roles',
    component: () => import('../pages/RoleListPage.vue'),
  },
  {
    path: 'roles/:id',
    component: () => import('../pages/RoleDetailPage.vue'),
  },
  {
    path: 'roles/:id/:action',
    component: () => import('../pages/RoleDetailPage.vue'),
  },
];
