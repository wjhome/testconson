import authAxios from '../base';

export const createRole = async roleName => {
  const response = await authAxios.post(`/role`, { name: roleName, policy: {} });
  return response;
};

export const getRole = async roleId => {
  const response = await authAxios.get(`/role/${roleId}`);
  return response;
};

export const listRoles = async (page = 1, limit = 9999, keyword = '') => {
  const response = await authAxios.get(`/role?_page=${page}&_limit=${limit}&keyword=${keyword}`);
  return response;
};

export const updateRole = async role => {
  const response = await authAxios.put(`/role/${role.id}`, { name: role.name });
  return response;
};

export const deleteRole = async roleId => {
  const response = await authAxios.delete(`/role/${roleId}`);
  return response;
};
