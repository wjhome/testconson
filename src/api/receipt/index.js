import authAxios from '../base';

export const createReceipt = async receipt => {
  const response = await authAxios.post(`/receipt`, receipt);
  return response;
};

export const getReceipt = async receiptId => {
  const response = await authAxios.get(`/receipt/${receiptId}`);
  return response;
};

export const listReceipts = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/receipt?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const listReceiptsByCompany = async (companyId, page = 1, limit = 9999) => {
  const response = await authAxios.get(`/receipt?companyId=${companyId}&_page=${page}&_limit=${limit}`);
  return response;
};

export const listReceiptsByInvoiceId = async (invoiceId, page = 1, limit = 9999) => {
  const response = await authAxios.get(`/receipt?invoiceId=${invoiceId}&_page=${page}&_limit=${limit}`);
  return response;
};

export const updateReceipt = async (id, data) => {
  const response = await authAxios.put(`/receipt/${id}`, data);
  return response;
};

export const cancelReceipt = async receiptId => {
  const response = await authAxios.delete(`/receipt/${receiptId}`);
  return response;
};

export const postReceipt = async (id, data) => {
  const response = await authAxios.post(`/receipt/${id}/post`, data);
  return response;
};

export const confirmReceipt = async id => {
  const response = await authAxios.post(`/receipt/${id}/confirm`);
  return response;
};
