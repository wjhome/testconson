import authAxios from '../base';

export const createCompany = async company => {
  const response = await authAxios.post(`/company`, company);
  return response;
};

export const getCompany = async companyId => {
  const response = await authAxios.get(`/company/${companyId}`);
  return response;
};

export const listCompanies = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/company?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const listCompaniesByKey = async (key, keyword, page = 1, limit = 9999) => {
  const response = await authAxios.get(`/company?${key}=${keyword}&_page=${page}&_limit=${limit}`);
  return response;
};

export const updateCompany = async (id, data) => {
  const response = await authAxios.put(`/company/${id}`, data);
  return response;
};

export const deleteCompany = async companyId => {
  const response = await authAxios.delete(`/company/${companyId}`);
  return response;
};
