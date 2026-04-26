import authAxios from '../base';

export const createDiscount = async discount => {
  const response = await authAxios.post(`/discount`, discount);
  return response;
};

export const getDiscount = async discountId => {
  const response = await authAxios.get(`/discount/${discountId}`);
  return response;
};

export const listDiscounts = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/discount?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateDiscount = async (id, data) => {
  const response = await authAxios.put(`/discount/${id}`, data);
  return response;
};

export const deleteDiscount = async discountId => {
  const response = await authAxios.delete(`/discount/${discountId}`);
  return response;
};
