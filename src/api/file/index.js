import authAxios from '../base';

export const createFile = async file => {
  const response = await authAxios.post(`/file`, file);
  return response;
};

export const getFile = async fileId => {
  const response = await authAxios.get(`/file/${fileId}`);
  return response;
};

export const listFiles = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/file?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateFile = async (id, data) => {
  const response = await authAxios.put(`/file/${id}`, data);
  return response;
};

export const deleteFile = async fileId => {
  const response = await authAxios.delete(`/file/${fileId}`);
  return response;
};
