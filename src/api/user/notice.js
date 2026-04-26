import authAxios from '../base';

export const createNotice = async notice => {
  const response = await authAxios.post(`/notice`, notice);
  return response;
};

export const getNotice = async noticeId => {
  const response = await authAxios.get(`/notice/${noticeId}`);
  return response;
};

export const listNotices = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/notice?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateNotice = async (id, data) => {
  const response = await authAxios.put(`/notice/${id}`, data);
  return response;
};

export const deleteNotice = async noticeId => {
  const response = await authAxios.delete(`/notice/${noticeId}`);
  return response;
};
