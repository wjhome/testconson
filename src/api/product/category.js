import authAxios from '../base';

export const createCategory = async category => {
  const response = await authAxios.post(`/category`, category);
  return response;
};

export const getCategory = async categoryId => {
  const response = await authAxios.get(`/category/${categoryId}`);
  return response;
};

export const listCategories = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/category?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateCategory = async (id, data) => {
  const response = await authAxios.put(`/category/${id}`, data);
  return response;
};

export const deleteCategory = async categoryId => {
  const response = await authAxios.delete(`/category/${categoryId}`);
  return response;
};
