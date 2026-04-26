import authAxios from '../base';

export const createNote = async note => {
  const response = await authAxios.post(`/note`, note);
  return response;
};

export const getNote = async noteId => {
  const response = await authAxios.get(`/note/${noteId}`);
  return response;
};

export const listNotes = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/note?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateNote = async (id, data) => {
  const response = await authAxios.put(`/note/${id}`, data);
  return response;
};

export const deleteNote = async noteId => {
  const response = await authAxios.delete(`/note/${noteId}`);
  return response;
};
