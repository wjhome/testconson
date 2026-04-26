import authAxios from '../base';

export const createInvoice = async invoice => {
  const response = await authAxios.post(`/invoice`, invoice);
  return response;
};

export const getInvoice = async invoiceId => {
  const response = await authAxios.get(`/invoice/${invoiceId}`);
  return response;
};

export const listInvoices = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/invoice?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const listInvoicesByCompany = async (companyId, page = 1, limit = 9999) => {
  const response = await authAxios.get(`/invoice?companyId=${companyId}&_page=${page}&_limit=${limit}`);
  return response;
};

export const updateInvoice = async (id, data) => {
  const response = await authAxios.put(`/invoice/${id}`, data);
  return response;
};

export const cancelInvoice = async invoiceId => {
  const response = await authAxios.delete(`/invoice/${invoiceId}`);
  return response;
};

export const postInvoice = async (id, data) => {
  const response = await authAxios.post(`/invoice/${id}/post`, data);
  return response;
};

export const confirmInvoice = async invoiceId => {
  const response = await authAxios.post(`/invoice/${invoiceId}/confirm`);
  return response;
};

export const copyInvoice = async invoiceId => {
  const response = await authAxios.post(`/invoice/${invoiceId}/copy`);
  return response;
};

export const versionInvoice = async (invoiceId, data) => {
  const response = await authAxios.post(`/invoice/${invoiceId}/version`, data);
  return response;
};
