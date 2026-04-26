import authAxios from '../base';

export const createProduct = async product => {
  const response = await authAxios.post(`/product`, product);
  return response;
};

export const getProduct = async productId => {
  const response = await authAxios.get(`/product/${productId}`);
  return response;
};

export const listProducts = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/product?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateProduct = async (id, data) => {
  const response = await authAxios.put(`/product/${id}`, data);
  return response;
};

export const deleteProduct = async productId => {
  const response = await authAxios.delete(`/product/${productId}`);
  return response;
};
