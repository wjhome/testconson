export const noticeRoutes = [
  {
    path: 'notices',
    component: () => import('../pages/NoticeListPage.vue'),
  },
  {
    path: 'notices/:id',
    component: () => import('../pages/NoticeDetailPage.vue'),
  },
  {
    path: 'notices/:id/:action',
    component: () => import('../pages/NoticeDetailPage.vue'),
  },
];
