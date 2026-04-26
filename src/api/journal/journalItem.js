import authAxios from '../base';

export const createJournalItem = async journalItem => {
  const response = await authAxios.post(`/journalItem`, journalItem);
  return response;
};

export const getJournalItem = async journalItemId => {
  const response = await authAxios.get(`/journalItem/${journalItemId}`);
  return response;
};

export const listJournalItems = async (page = 1, limit = 9999, journalId = '') => {
  const response = await authAxios.get(
    `/journalItem?_page=${page}&_limit=${limit}${journalId ? `&journalId=${journalId}` : ``}`
  );
  return response;
};

export const listJournalItemsByKey = async (key, keyword, page = 1, limit = 9999) => {
  const response = await authAxios.get(`/journalItem?${key}=${keyword}&_page=${page}&_limit=${limit}`);
  return response;
};

export const updateJournalItem = async (id, data) => {
  const response = await authAxios.put(`/journalItem/${id}`, data);
  return response;
};

export const deleteJournalItem = async journalItemId => {
  const response = await authAxios.delete(`/journalItem/${journalItemId}`);
  return response;
};
