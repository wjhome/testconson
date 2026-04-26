import authAxios from '../base';

export const getMe = async meId => {
  try {
    const response = await authAxios.get(`/Me/${meId}`);
    return response;
  } catch (error) {
    console.error('獲取用戶信息失敗:', error);

    // 區分不同類型的錯誤
    if (error.response) {
      const { status, data } = error.response;
      if (status === 500) {
        throw new Error('服務器內部錯誤，請聯繫管理員');
      } else if (status === 401) {
        throw new Error('身份驗證失敗，請重新登入');
      }
    }

    throw new Error('網絡請求失敗，請檢查網絡連接');
  }
};

export const updateMe = async me => {
  const response = await authAxios.put(`/me/${me.id}`, { name: me.name });
  return response;
};
