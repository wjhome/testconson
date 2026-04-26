export const productRoutes = [
  {
    path: 'products',
    component: () => import('../pages/ProductListPage.vue'),
  },
  {
    path: 'products/:id',
    component: () => import('../pages/ProductDetailPage.vue'),
  },
  {
    path: 'products/:id/:action',
    component: () => import('../pages/ProductDetailPage.vue'),
  },
];
