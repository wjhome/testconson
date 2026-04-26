import authAxios from '../base';

export const createQuote = async quote => {
  const response = await authAxios.post(`/quote`, quote);
  return response;
};

export const getQuote = async quoteId => {
  const response = await authAxios.get(`/quote/${quoteId}`);
  return response;
};

export const listQuotes = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/quote?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateQuote = async (id, data) => {
  const response = await authAxios.put(`/quote/${id}`, data);
  return response;
};

export const cancelQuote = async quoteId => {
  const response = await authAxios.delete(`/quote/${quoteId}`);
  return response;
};

export const postQuote = async (id, data) => {
  const response = await authAxios.post(`/quote/${id}/post`, data);
  return response;
};

export const confirmQuote = async quoteId => {
  const response = await authAxios.post(`/quote/${quoteId}/confirm`);
  return response;
};

export const copyQuote = async quoteId => {
  const response = await authAxios.post(`/quote/${quoteId}/copy`);
  return response;
};

export const quoteToInvoice = async quoteId => {
  const response = await authAxios.post(`/quote/${quoteId}/invoice`);
  return response;
}