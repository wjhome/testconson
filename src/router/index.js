// src/router/index.js
import { auth } from '@/firebase';
import { userLogin } from '@/store/';
import { signInWithEmailAndPassword, getIdToken, signOut } from 'firebase/auth';
import Vue from 'vue';
import VueRouter from 'vue-router';

import { categoryRoutes } from './category';
import { companyRoutes } from './company';
import { contactRoutes } from './contact';
import { discountRoutes } from './discount';
import { fileRoutes } from './file';
import { invoiceRoutes } from './invoice';
import { journalRoutes } from './journal';
import { noteRoutes } from './note';
import { noticeRoutes } from './notice';
import { productRoutes } from './product';
import { quoteRoutes } from './quote';
import { receiptRoutes } from './receipt';
import { reportRoutes } from './reports';
import { roleRoutes } from './role';
import { userRoutes } from './user';
import { browserLocalPersistence, setPersistence } from 'firebase/auth';

Vue.use(VueRouter);

setPersistence(auth, browserLocalPersistence)
  .then(() => console.log('已配置為 LOCAL 持久化'))
  .catch(err => console.error('Firebase persistence error:', err));

const router = new VueRouter({
  mode: 'history',
  base: import.meta.env.BASE_URL,
  routes: [
    {
      path: '/login',
      component: () => import('../pages/LoginPage.vue'),
    },
    {
      path: '/',
      redirect: '/home',
      meta: { requiresAuth: true },
      component: () => import('../layouts/BaseLayout.vue'),
      children: [
        {
          path: 'home',
          component: () => import('../pages/HomePage.vue'),
        },
        ...roleRoutes,
        ...userRoutes,
        ...contactRoutes,
        ...companyRoutes,
        ...categoryRoutes,
        ...productRoutes,
        ...quoteRoutes,
        ...invoiceRoutes,
        ...fileRoutes,
        ...noticeRoutes,
        ...receiptRoutes,
        ...journalRoutes,
        ...noteRoutes,
        ...discountRoutes,
        ...reportRoutes,
        {
          path: 'docs',
          component: () => import('../pages/DocsPage.vue'),
        },
      ],
    },
  ],
});

// 檢查路由是否需要身份驗證
const isAuthRequired = to => {
  return to.matched.some(record => record.meta && record.meta.requiresAuth);
};

// ✅ 刷新 token 的函數
const refreshAuthToken = async () => {
  try {
    const user = auth.currentUser;
    if (user) {
      const newToken = await getIdToken(user, true);
      localStorage.setItem('firebase_token', newToken);
      console.log('🔄 Token 已自動刷新');
      return true;
    }
    return false;
  } catch (error) {
    console.error('Token refresh failed:', error);
    return false;
  }
};

// ✅ 智能認證檢查
const checkAuth = async () => {
  return new Promise(async (resolve) => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      unsubscribe();

      if (user) {
        const token = localStorage.getItem('firebase_token');
        const staffId = localStorage.getItem('staffId');
        
        if (!token || !staffId) {
          resolve({ isAuthenticated: false });
          return;
        }

        try {
          const tokenRefreshed = await refreshAuthToken();
          
          if (tokenRefreshed) {
            const loginStore = userLogin();
            await loginStore.verifyStaff(staffId);
            resolve({ isAuthenticated: true });
          } else {
            resolve({ isAuthenticated: false });
          }
        } catch (error) {
          console.error('Staff verification failed:', error);
          localStorage.removeItem('staffId');
          localStorage.removeItem('firebase_token');
          resolve({ isAuthenticated: false });
        }
      } else {
        resolve({ isAuthenticated: false });
      }
    }, (error) => {
      console.error('Auth state error:', error);
      resolve({ isAuthenticated: false });
    });
  });
};

// ✅ 路由守衛
router.beforeEach(async (to, from, next) => {
  if (!isAuthRequired(to)) return next();

  console.log('🔐 檢查認證中...');
  
  try {
    const { isAuthenticated } = await checkAuth();
    
    if (isAuthenticated) {
      console.log('✅ 認證成功');
      return next();
    } else {
      console.log('❌ 未登入，重導至 /login');
      return next({ 
        path: '/login',
        query: { redirect: to.fullPath }
      });
    }
  } catch (error) {
    console.error('Auth error:', error);
    await signOut(auth);
    localStorage.removeItem('staffId');
    localStorage.removeItem('firebase_token');
    next({ path: '/login' });
  }
});

export default router;