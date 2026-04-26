export const noteRoutes = [
  {
    path: 'notes',
    component: () => import('../pages/NoteListPage.vue'),
  },
  {
    path: 'notes/:id',
    component: () => import('../pages/NoteDetailPage.vue'),
  },
  {
    path: 'notes/:id/:action',
    component: () => import('../pages/NoteDetailPage.vue'),
  },
];
