export const contractRoutes = [
  {
    path: 'contracts',
    component: () => import('../pages/ContractListPage.vue'),
  },
  {
    path: 'contracts/:id',
    component: () => import('../pages/ContractDetailPage.vue'),
  },
  {
    path: 'contracts/:id/:action',
    component: () => import('../pages/ContractDetailPage.vue'),
  },
];
