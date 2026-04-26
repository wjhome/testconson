export const receiptRoutes = [
  {
    path: 'receipts',
    component: () => import('../pages/ReceiptListPage.vue'),
  },
  {
    path: 'receipts?invoiceId=:id',
    component: () => import('../pages/ReceiptListPage.vue'),
  },
  {
    path: 'receipts/:id',
    component: () => import('../pages/ReceiptDetailPage.vue'),
  },
  {
    path: 'receipts/:id?invoiceId=:invoiceId',
    component: () => import('../pages/ReceiptDetailPage.vue'),
  },
  {
    path: 'receipts/:id/:action',
    component: () => import('../pages/ReceiptDetailPage.vue'),
  },
];
