import { useBvModal } from '@/composables/bvModal';
import { useApiStore } from '@/store/';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

function debounce(func, delay) {
  let timer = null;
  return function (...args) {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

export function useListPage(
  listApi,
  deleteApi,
  successMsg,
  failMsg,
  downloadApi = null,
  dataProcessor = null,
  filterProcessor = null,
  apiOptions = {}
) {
  const bvModal = useBvModal();
  const apiStore = useApiStore();

  const currentPage = ref(1);
  const perPage = ref(10);
  const rows = ref(1);

  const sortBy = ref('');
  const sortDesc = ref(true);

  const filter = ref('');
  const status = ref(null);

  const items = ref([]);

  const apiOptionsRef = ref(apiOptions);

  const filterItems = computed(() => {
    const filters = {
      filter: filter.value,
      status: status.value,
    };
    return filterProcessor ? filterProcessor(items.value, filters) : items.value;
  });

  const itemId = ref(0);

  const deleteItem = id => {
    itemId.value = id;
    bvModal.show('delete-modal');
  };

  const removeItem = async id => {
    try {
      await apiStore.handleApiCall(() => deleteApi(id), successMsg, failMsg);
      const index = items.value.findIndex(item => item.id === id);
      if (index !== -1) {
        items.value.splice(index, 1);
      }
      bvModal.hide('delete-modal');
      fetchItems(); // 重新獲取當前頁數據
    } catch (error) {
      console.error('删除項目時出錯:', error);
    }
  };

  const downloadItem = data => {
    if (downloadApi) {
      const link = document.createElement('a');
      link.href = downloadApi(data);
      link.target = '_blank';
      link.download = data.item.label;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const fetchItems = async () => {
    try {
      const result = await apiStore.handleApiCall(
        () => {
          console.log('Fetching items with:', {
            page: currentPage.value,
            limit: perPage.value,
            keyword: filter.value,
            key: apiOptionsRef.value.key
          });
          return listApi(currentPage.value, perPage.value, filter.value);
        },
        // '列表加載成功',
        // '列表加載失敗'
      );
      console.log('API response:', result);
      console.log('Setting items:', result.records); // 調試：確認 records 內容
      currentPage.value = result.page;
      perPage.value = result.limit;
      rows.value = result.totalRecordCount;
      items.value = dataProcessor ? dataProcessor(result.records) : result.records;
      console.log('Items after update:', items.value); // 調試：確認 items 更新
    } catch (error) {
      console.error('獲取列表數據時出錯:', error);
      items.value = []; // 錯誤時清空 items
    }
  };

  const debouncedFetchItems = debounce(() => {
    console.log('Debounced fetch triggered with currentPage:', currentPage.value);
    // currentPage.value = 1;
    fetchItems();
  }, 300); 

  const isComposing = ref(false);

  const handleCompositionStart = () => {
    isComposing.value = true;
  };

  const handleCompositionEnd = () => {
    isComposing.value = false;
    debouncedFetchItems();
  };

// 僅在 filter 或 perPage 變化時重置 currentPage
  watch([filter, perPage], () => {
    if (!isComposing.value) {
      console.log('Filter or perPage changed, resetting to page 1');
      currentPage.value = 1;
      debouncedFetchItems();
    }
  });

  // 單獨監聽 currentPage
  watch(currentPage, (newPage) => {
    console.log('CurrentPage changed to:', newPage);
    if (!isComposing.value) {
      debouncedFetchItems();
    }
  });

  watch(() => apiOptionsRef.value.key, () => {
    console.log('API options key changed, resetting to page 1');
    currentPage.value = 1;

    fetchItems();
  });

  onMounted(() => {
    window.addEventListener('compositionstart', handleCompositionStart);
    window.addEventListener('compositionend', handleCompositionEnd);
    fetchItems();
  });

  onBeforeUnmount(() => {
    window.removeEventListener('compositionstart', handleCompositionStart);
    window.removeEventListener('compositionend', handleCompositionEnd);
  });

  return {
    currentPage,
    fetchItems,
    perPage,
    rows,
    sortBy,
    sortDesc,
    filter,
    status,
    items,
    filterItems,
    itemId,
    deleteItem,
    removeItem,
    downloadItem,
  };
}