import authAxios from '../base';

export const createJournal = async journal => {
  const response = await authAxios.post(`/journal`, journal);
  return response;
};

export const getJournal = async journalId => {
  const response = await authAxios.get(`/journal/${journalId}`);
  return response;
};

export const listJournals = async (page = 1, limit = 9999, companyId = '', contactId = '') => {
  const response = await authAxios.get(
    `/journal?_page=${page}&_limit=${limit}${companyId ? `&companyId=${companyId}` : ``}${contactId ? `&contactId=${contactId}` : ``}`
  );
  return response;
};

export const listJournalsByKey = async (key, keyword, page = 1, limit = 9999) => {
  const response = await authAxios.get(`/journal?${key}=${keyword}&_page=${page}&_limit=${limit}`);
  return response;
};

export const updateJournal = async (id, data) => {
  const response = await authAxios.put(`/journal/${id}`, data);
  return response;
};

export const deleteJournal = async journalId => {
  const response = await authAxios.delete(`/journal/${journalId}`);
  return response;
};
