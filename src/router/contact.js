export const contactRoutes = [
  {
    path: 'contacts',
    component: () => import('../pages/ContactListPage.vue'),
  },
  {
    path: 'contacts/:id',
    component: () => import('../pages/ContactDetailPage.vue'),
  },
  {
    path: 'contacts/:id/:action',
    component: () => import('../pages/ContactDetailPage.vue'),
  },
];
