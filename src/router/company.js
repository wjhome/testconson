export const companyRoutes = [
  {
    path: 'companies',
    component: () => import('../pages/CompanyListPage.vue'),
  },
  {
    path: 'companies/:id',
    component: () => import('../pages/CompanyDetailPage.vue'),
  },
  {
    path: 'companies/:id/:action',
    component: () => import('../pages/CompanyDetailPage.vue'),
  },
];
