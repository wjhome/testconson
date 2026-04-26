export const quoteRoutes = [
  {
    path: 'quotes',
    component: () => import('../pages/QuoteListPage.vue'),
  },
  {
    path: 'quotes/:id',
    component: () => import('../pages/QuoteDetailPage.vue'),
  },
  {
    path: 'quotes/:id/:action',
    component: () => import('../pages/QuoteDetailPage.vue'),
  },
];
