export const reportRoutes = [
  {
    path: 'staff-report',
    component: () => import('../pages/StaffReportPage.vue'),
  },
  {
    path: 'product-report',
    component: () => import('../pages/ProductReportPage.vue'),
  },
  {
    path: 'invoice-report',
    component: () => import('../pages/InvoiceReportPage.vue'),
  },
  {
    path: 'receipt-report',
    component: () => import('../pages/ReceiptReportPage.vue'),
  },
];
