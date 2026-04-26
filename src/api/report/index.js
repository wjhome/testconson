//{{url}}/{{module}}/invoice?startDate=2025-01-01&endDate=2025-12-31
import authAxios from '../base';

export const getInvoiceReport = async (startDate, endDate) => {
  const response = await authAxios.get(`/report/invoice?startDate=${startDate}&endDate=${endDate}`);
  return response;
};

export const getProductReport = async (startDate, endDate) => {
  const response = await authAxios.get(`/report/product?startDate=${startDate}&endDate=${endDate}`);
  return response;
};

export const getReceiptReport = async (startDate, endDate) => {
  const response = await authAxios.get(`/report/receipt?startDate=${startDate}&endDate=${endDate}`);
  return response;
};
