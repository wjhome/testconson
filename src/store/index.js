import { getMe } from '@/api/user/me';
import { showToast, useBvToast } from '@/composables/bvToast';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import { auth } from '../firebase';
import { getIdToken } from 'firebase/auth';

export const useApiStore = defineStore('apiStore', () => {
  const isLoading = ref(false);
  const bvToast = useBvToast();

  const showMessage = (message, variant) => {
    showToast(bvToast, message, variant);
  };

  const handleApiCall = async (apiCall, successMsg, errorMsg) => {
    isLoading.value = true;
    try {
      const result = await apiCall();
      showMessage(successMsg, 'success');
      return result;
    } catch (error) {
      console.error(errorMsg, error);
      showMessage(errorMsg, 'danger');
      throw error;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    isLoading,
    showMessage,
    handleApiCall,
  };
});

export const userLogin = defineStore('login', () => {
  const staff = ref({});

  const signIn = async (email, password) => {
    try {
      const userCredential = await auth.signInWithEmailAndPassword(email, password);
      const user = userCredential.user;
      const uid = user.uid;
      localStorage.setItem('staffId', uid);
      
      // ✅ 保存最新 token
      const token = await getIdToken(user);
      localStorage.setItem('firebase_token', token);
      
      await verifyStaff(uid);
    } catch (error) {
      signOut();
      console.error('登入錯誤:', error);
    }
  };

  const verifyStaff = async uid => {
    if (!uid) throw new Error('用戶 ID 不存在');

    try {
      const staffResult = await getMe(uid);

      if (!staffResult || !staffResult.uid) {
        throw new Error('用戶權限不足或不存在');
      }
      staff.value = staffResult;
    } catch (error) {
      signOut();
      throw error;
    }
  };

  const signOut = () => {
    auth.signOut();
    localStorage.removeItem('staffId');
    localStorage.removeItem('firebase_token');
    staff.value = {};
  };

  return { signIn, staff, signOut, verifyStaff };
});

export const globalStore = defineStore('global', () => {
  const departmentTypeOptions = ref([
    { text: 'CB', value: 'cb' },
    { text: 'CA', value: 'ca' },
    { text: 'CL', value: 'cl' },
  ]);
  const companyBranchCategoryOptions = ref(['總行', '分行']);
  const companyLogCategoryOptions = ref([
    '公司名', '東主', '董事', '股東', '董事 & 股東',
    '地址', '聯絡人資料', '其他',
  ]);
  const virtualOfficeStatusOptions = ref(['申請中', '啟用', '停用', 'NULL', '不提供服務', '暫停']);
  const serviceOfficeStatusOptions = ref(['申請中', '啟用', '停用', 'NULL', '不提供服務']);
  const otherServicesStatusOptions = ref(['會議室/活動場地', 'Day Pass', 'Monthly Pass', 'Top up plan', 'NULL']);
  const accountingTaxationStatusOptions = ref(['DR', 'NULL', '不提供服務', 'Last Audit Date:', 'Tax']);
  const secretarialServicesStatusOptions = ref(['申請中', 'CS1', 'CS2', 'CS1P', '停用', 'DR', 'NULL', '不提供服務']);
  const companySetupStatusOptions = ref(['申請中', '已完成', 'NULL', '不提供服務']);
  const virtualOfficeBranchOptions = ref(['MK', 'LCK', 'WC', 'TW', 'KT', 'SS', 'TST', 'N/A']);
  const servicedOfficeBranchOptions = ref(['MK', 'LCK', 'WC', 'TW', 'KT', 'SS', 'TST', 'N/A']);
  const otherServicesBranchOptions = ref(['MK', 'LCK', 'WC', 'TW', 'KT', 'SS', 'TST', 'N/A']);
  const accountingTaxationTeamOptions = ref([
    'Team 1', 'Team 2', 'Team 3', 'Team 4-5', 'Team 4L',
    'Team 4A', 'Team 4J', '6L', '6A', '6J', 'Team D', 'NULL',
  ]);
  const secretarialServicesTeamOptions = ref([
    'Team 1', 'Team 2', 'Team 3', 'Team 4-5', 'Team 4L',
    'Team 4A', 'Team 4J', '6L', '6A', '6J', 'Team D', 'NULL',
  ]);
  const companySetupTeamOptions = ref([
    'Team 1', 'Team 2', 'Team 3', 'Team 4-5', 'Team 4L',
    'Team 4A', 'Team 4J', '6L', '6A', '6J', 'Team D', 'NULL',
  ]);
  const companyTypeOptions = ref([
    '獨資公司', '合夥公司', '有限公司 (私人)', '有限公司 (公眾)',
    '非牟利公司 (擔保)', '慈善機構 (Charity)', '離岸公司',
  ]);
  const companyStatusOptions = ref(['仍註冊 (Normal)', '休眠 (Dormant)', '撤銷中 (DR)', '已結業', '除名', '清盤']);
  const customerSourceOptions = ref(['Yahoo', 'Google', 'Referral', '廣告牌', 'Existing', 'Event', 'Facebook', 'IG']);
  const kycInfoStatusOptions = ref(['跟進中', '已完成', 'N/A']);
  const directoryOptions = ref(['流動', '固定', '流動及固定', 'NULL']);
  const trueFalseOptions = ref(['Yes', 'No', 'N/A']);
  const mailForwardingAddressOptions = ref(['NULL', '郵寄地址A', '郵寄地址B', '公司註冊地址']);

  return {
    departmentTypeOptions, virtualOfficeStatusOptions, serviceOfficeStatusOptions,
    otherServicesStatusOptions, accountingTaxationStatusOptions, secretarialServicesStatusOptions,
    companySetupStatusOptions, virtualOfficeBranchOptions, servicedOfficeBranchOptions,
    otherServicesBranchOptions, accountingTaxationTeamOptions, secretarialServicesTeamOptions,
    companySetupTeamOptions, companyTypeOptions, companyStatusOptions,
    companyBranchCategoryOptions, companyLogCategoryOptions, customerSourceOptions,
    kycInfoStatusOptions, directoryOptions, trueFalseOptions, mailForwardingAddressOptions,
  };
});