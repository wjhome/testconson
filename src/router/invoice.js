export const invoiceRoutes = [
  {
    path: 'invoices',
    component: () => import('../pages/InvoiceListPage.vue'),
  },
  {
    path: 'invoices/:id',
    component: () => import('../pages/InvoiceDetailPage.vue'),
  },
  {
    path: 'invoices/:id/:action',
    component: () => import('../pages/InvoiceDetailPage.vue'),
  },
];
