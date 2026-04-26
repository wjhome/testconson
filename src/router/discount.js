export const discountRoutes = [
  {
    path: 'discounts',
    component: () => import('../pages/DiscountListPage.vue'),
  },
  {
    path: 'discounts/:id',
    component: () => import('../pages/DiscountDetailPage.vue'),
  },
  {
    path: 'discounts/:id/:action',
    component: () => import('../pages/DiscountDetailPage.vue'),
  },
];
