import authAxios from '../base';

export const createUser = async user => {
  const response = await authAxios.post(`/user`, user);
  return response;
};

export const getUser = async userId => {
  const response = await authAxios.get(`/user/${userId}`);
  return response;
};
export const listUsers = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/user?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateUser = async (id, data) => {
  const response = await authAxios.put(`/user/${id}`, data);
  return response;
};

export const deleteUser = async userId => {
  const response = await authAxios.delete(`/user/${userId}`);
  return response;
};

export const getUserByUid = async uid => {
  const response = await authAxios.post(`/user/readByUid?uid=${uid}`);
  return response;
};
