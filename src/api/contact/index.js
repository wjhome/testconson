import authAxios from '../base';

export const createContact = async contact => {
  const response = await authAxios.post(`/contact`, contact);
  return response;
};

export const getContact = async contactId => {
  const response = await authAxios.get(`/contact/${contactId}`);
  return response;
};

export const listContacts = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/contact?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateContact = async (id, data) => {
  const response = await authAxios.put(`/contact/${id}`, data);
  return response;
};

export const deleteContact = async contactId => {
  const response = await authAxios.delete(`/contact/${contactId}`);
  return response;
};
