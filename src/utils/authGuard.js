import { auth } from '@/firebase';
import { getIdToken } from 'firebase/auth';

let refreshInterval;

// ✅ 啟動 token 自動刷新（每 1 小時）
export const startTokenRefresh = () => {
  if (refreshInterval) clearInterval(refreshInterval);
  
  refreshInterval = setInterval(async () => {
    try {
      const user = auth.currentUser;
      if (user) {
        const newToken = await getIdToken(user, true);
        localStorage.setItem('firebase_token', newToken);
        console.log('⏰ 背景 token 刷新成功');
      }
    } catch (error) {
      console.error('Background token refresh failed:', error);
    }
  }, 60 * 60 * 1000); // 每小時刷新一次
};

// ✅ 停止刷新
export const stopTokenRefresh = () => {
  if (refreshInterval) {
    clearInterval(refreshInterval);
    refreshInterval = null;
  }
};