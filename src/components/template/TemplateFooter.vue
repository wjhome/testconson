<template>
  <div class="footer">
    <template v-if="!isReceipt">
      <p>Payment method 付款方式:</p>

      <div v-if="paymentMethods.length > 0" class="d-flex" style="margin-bottom: 20px">
        <div class="mr-2">
          <div v-for="(payment, index) in paymentMethods" :key="index" v-html="payment"></div>
        </div>
        <div style="width: 40%">
          <img style="position: absolute" src="/paymentCode.jpg" alt="Payment Code" width="100px" />
        </div>
      </div>
    </template>

    <hr />
    <div>
      <h5>{{ addressInfo.companyName }}</h5>
      <p v-html="addressInfo.address"></p>
      <div class="d-flex justify-content-between" style="width: 100%">
        <p>Tel: {{ addressInfo.tel }}</p>
        <p>Fax: {{ addressInfo.fax }}</p>
        <p v-if="addressInfo.email">E-mail: {{ addressInfo.email }}</p>
        <p v-if="addressInfo.website">Website: {{ addressInfo.website }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, defineProps } from 'vue';

const props = defineProps({
  type: String,
  content: String,
  isReceipt: Boolean,
});

function generatePaymentParagraph(englishText, chineseText) {
  return `<p>${englishText} ${chineseText}</p>`;
}

function generateChequePaymentText(payableTo, fileNumberNote) {
  const englishText = `Cross cheque(s) payable to “${payableTo}” can be made. Please mark your file number at the back of the cheque(s)`;
  const chineseText = `劃線支票繳交 (支票抬頭請寫”${payableTo}”)，並在背後寫上${fileNumberNote}`;
  return { englishText, chineseText };
}

function generateFPSOrBankDepositParagraph(fpsId, bankAccount, fileNumberNote) {
  const englishText = `FPS or Bank Deposit: Please make payment to FPS ID: ${fpsId} or HSBC A/C: ${bankAccount}, and Email / Fax the receipt or payment screen to us with your file number`;
  const chineseText = `轉數快 或 銀行入數: 可存款至「轉數快」識別碼: ${fpsId} 或 匯豐銀行賬戶: ${bankAccount}，以及將收據或轉賬圖片電郵 / 傳真至本公司，並註明${fileNumberNote}`;
  return generatePaymentParagraph(englishText, chineseText);
}

function generateBankTransferParagraph(bankAccount, fileNumberNote) {
  const englishText = `Bank Deposit: Please make payment to the bank account: ${bankAccount} and Email / Fax the receipt or payment screen to us with your file number`;
  const chineseText = `銀行轉帳: 可存款至銀行賬戶: ${bankAccount}，以及將收據或轉賬圖片電郵 / 傳真至本公司，並註明${fileNumberNote}`;
  return generatePaymentParagraph(englishText, chineseText);
}

const paymentConfigs = {
  CB: {
    payableTo: 'Conson Business Limited',
    fileNumberNote: '客戶編號',
    cashLocation: 'Head Office',
    fpsId: '8829053',
    bankAccount: '168-1-034862',
  },
  CA: {
    payableTo: 'Conson Accounting Limited',
    fileNumberNote: '貴公司客戶編號',
    cashLocation: 'Head Office',
    fpsId: '112738885',
    bankAccount: '168-4-031113',
  },
  CL: {
    payableTo: 'Conson Limited',
    fileNumberNote: '貴公司客戶編號',
    cashLocation: 'Head Office',
    fpsId: '112328299',
    bankAccount: '168-478899-838',
  },
  CPA: {
    payableTo: 'Conson CPA Limited',
    fileNumberNote: '貴公司客戶編號',
    cashLocation: 'Head Office',
    fpsId: '115190837',
    bankAccount: '534-573464-838',
  },

  Coffice1: {
    remark: 'WC Coffice',
    payableTo: 'Conson Business Limited',
    fileNumberNote: '客戶編號',
    cashLocation: 'Head Office',
    fpsId: '8829053',
    bankAccount: '168-1-034862',
  },
  Coffice2: {
    remark: 'TST&TW Coffice',
    payableTo: 'Conson Serviced Offices Limited',
    fileNumberNote: '客戶編號',
    cashLocation: 'Office',
    bankTransferAccount: '760-701-0477-1',
  },
  Coffice3: {
    payableTo: 'Conson Business KT Limited',
    fileNumberNote: '客戶編號',
    cashLocation: 'Office',
    bankTransferAccount: '884-502088-526',
  },
  CPA1: {
    payableTo: 'Conson CPA Limited',
    fileNumberNote: '貴公司客戶編號',
    cashLocation: 'Head Office',
    fpsId: '115190837',
    bankAccount: '534-573464-838',
  },
  CPA2: {
    payableTo: 'Conson CPA Limited',
    fileNumberNote: '貴公司客戶編號',
    cashLocation: 'Head Office',
    fpsId: '115190837',
    bankAccount: '534-573464-838',
  },
};

const addressConfigs = {
  Coffice1: {
    remark: 'WC Coffice',
    companyName: 'Coffice Coworking Space Limited',
    address: `Head Office: Unit 1101 11/F Cheung Sha Wan Plaza Tower 1 833 Cheung Sha Wan Road Lai Chi Kok Kowloon<br/>Hong Kong Branches: Tsim Sha Tsui, Wan Chai, Tsuen Wan, Kwun Tong, Sheung Shui`,
    tel: '(852) 3467 0600',
    fax: '(852) 3467 0606',
    email: 'info@coffice.com.hk',
    website: 'http://www.coffice.com.hk',
  },
  Coffice2: {
    remark: 'TST&TW Coffice',
    companyName: 'Coffice Coworking Space Limited',
    address: `Head Office: Unit 1101 11/F Cheung Sha Wan Plaza Tower 1 833 Cheung Sha Wan Road Lai Chi Kok Kowloon<br/>Hong Kong Branches: Tsim Sha Tsui, Wan Chai, Tsuen Wan, Kwun Tong, Sheung Shui`,
    tel: '(852) 3467 0600',
    fax: '(852) 3467 0606',
    email: 'info@coffice.com.hk',
    website: 'http://www.coffice.com.hk',
  },
  Coffice3: {
    remark: 'KT Coffice',
    companyName: 'Coffice Coworking Space Limited',
    address: `Head Office: Unit 1101 11/F Cheung Sha Wan Plaza Tower 1 833 Cheung Sha Wan Road Lai Chi Kok Kowloon<br/>Hong Kong Branches: Tsim Sha Tsui, Wan Chai, Tsuen Wan, Kwun Tong, Sheung Shui`,
    tel: '(852) 3467 0600',
    fax: '(852) 3467 0606',
    email: 'info@coffice.com.hk',
    website: 'http://www.coffice.com.hk',
  },
  CA: {
    companyName: 'Conson Accounting Limited',
    address: `總行地址：香港九龍彌敦道 555 號九龍行 7 樓全層 <br/> Headquarters: 7/F, Kowloon Building, 555 Nathan Road, Kowloon, Hong Kong<br/> 香港分行: 尖沙咀 灣仔 荃灣 荔枝角 觀塘 上水`,
    tel: '(852) 2338 8500',
    fax: '(852) 2338 0026',
    email: '',
    website: 'http://www.conson.com.hk',
  },
  CB: {
    companyName: 'Conson Business Limited',
    address: `Head Office: 7/F Kowloon Building 555 Nathan Road Kowloon Hong Kong<br/>Hong Kong Branches: Tsim Sha Tsui, Wan Chai, Tsuen Wan, Lai Chi Kwok, Kwun Tong, Sheung Shui<br/>China Branches: Shenzhen, Guangzhou, Shanghai, Beijing`,
    tel: '(852) 2159 8001',
    fax: '(852) 2159 8099',
    email: 'business@conson.com.hk',
    website: 'http://www.conson.com.hk',
  },
  CL: {
    companyName: 'Conson Limited',
    address: `總行地址：香港九龍彌敦道 555 號九龍行 7 樓全層<br/>Headquarters: 7/F, Kowloon Building, 555 Nathan Road, Kowloon, Hong Kong<br/>香港分行: 尖沙咀 灣仔 荃灣 荔枝角 觀塘 上水`,
    tel: '(852) 2338 8500',
    fax: '(852) 2338 0026',
    email: '',
    website: 'http://www.conson.com.hk',
  },
  CPA1: {
    companyName: 'Conson CPA Limited',
    address: `香港九龍尖沙咀彌敦道132號美麗華廣場A座22樓2212室<br/>Suite 2212, 22/F, Mira Place, Tower A, 132 Nathan Road, Tsim Sha Tsui, Kowloon, Hong Kong`,
    tel: '(852) 2781 3736',
    fax: '(852) 2338 0026',
    email: 'cpa@conson.com.hk',
    website: '',
  },
  CPA2: {
    companyName: 'Conson CPA Limited',
    address: `香港九龍尖沙咀彌敦道132號美麗華廣場A座22樓2212室<br/>Suite 2212, 22/F, Mira Place, Tower A, 132 Nathan Road, Tsim Sha Tsui, Kowloon, Hong Kong`,
    tel: '(852) 2781 3736',
    fax: '(852) 2338 0026',
    email: 'cpa@conson.com.hk',
    website: '',
  },
};

const footer = Object.entries(paymentConfigs).map(([key, config]) => {
  const { payableTo, fileNumberNote, cashLocation, fpsId, bankAccount, bankTransferAccount } = config;
  const { englishText: chequeEnglish, chineseText: chequeChinese } = generateChequePaymentText(
    payableTo,
    fileNumberNote
  );
  const paymentMethods = [
    generatePaymentParagraph('Payment by Mail 郵寄付款 :', chequeChinese),
    generatePaymentParagraph(
      'Cash Payment 現金付款 :',
      `Payment can be made at our ${cashLocation} 可親臨本公司${cashLocation === 'Head Office' ? '總部' : '辦公室'}繳交`
    ),
  ];

  if (fpsId && bankAccount) {
    paymentMethods.push(generateFPSOrBankDepositParagraph(fpsId, bankAccount, fileNumberNote));
  } else if (bankTransferAccount) {
    paymentMethods.push(generateBankTransferParagraph(bankTransferAccount, fileNumberNote));
  }

  return { [key]: paymentMethods };
});

const paymentMethods = computed(() => {
  const found = footer.find(item => item[props.type]);
  return found ? found[props.type] : [];
});

const addressInfo = computed(() => {
  return (
    addressConfigs[props.type] || {
      companyName: '',
      address: '',
      tel: '',
      fax: '',
      email: '',
      website: '',
    }
  );
});
</script>

<style>
body {
  font-family: Arial, sans-serif;
}
hr {
  border: 1px solid red;
}
p {
  font-size: 12px;
  line-height: 1.5;
  margin: 0;
}

.footer {
  page-break-inside: avoid;
}
</style>
