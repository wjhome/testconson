import { ref } from 'vue';

function getFormattedDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function createKycInfo() {
  return {
    survey: {
      date: '',
      content: '',
      status: '',
    },
    declaration: {
      date: '',
      content: '',
      status: '',
    },
    idCard: {
      date: '',
      content: '',
      status: '',
    },
    certification: {
      date: '',
      content: '',
      status: '',
    },
    brCertificate: {
      date: '',
      content: '',
      status: '',
    },
    authorizationLetter: {
      date: '',
      content: '',
      status: '',
    },
    meetingRecords: {
      date: '',
      content: '',
      status: '',
    },
    addressProof: {
      date: '',
      content: '',
      status: '',
    },
    nnc1OrNar1: {
      date: '',
      content: '',
      status: '',
    },
    bviOrHolding: {
      date: '',
      content: '',
      status: '',
    },
    otherDocuments: {
      date: '',
      content: '',
      status: '',
    },
    search: {
      date: '',
      content: '',
      status: '',
    },
    ic: {
      date: '',
      content: '',
      status: '',
    },
  };
}

function createKycResult() {
  return {
    clientActivityRecord: '',
    clientSourceRiskLevel: '',
    businessRiskLevel: '',
    frequentMonitoring: '',
    searchDate: '',
    reviewer: '',
  };
}

const serviceConfig = {
  virtualOffice: {
    branch: '',
    date: '',
    status: '',
  },
  servicedOffice: {
    branch: '',
    date: '',
    status: '',
  },
  otherServices: {
    branch: '',
    date: '',
    status: '',
  },
  accountingTaxation: {
    team: '',
    date: '',
    status: '',
  },
  secretarialServices: {
    team: '',
    date: '',
    status: '',
  },
  companySetup: {
    team: '',
    date: '',
    status: '',
  },
};

const companyInfoConfig = {
  registrationAddress: '',
  retrievalCode: '',
  team: '',
  ubiNumber: '',
  companyRegistrationNumber: '',
  companyType: '',
  natureOfBusiness: '',
  companyStatus: '',
  establishmentLocation: '',
  establishmentYear: '',
  establishmentMonth: '',
  establishmentDate: '',
  mailingAddressA: '',
  mailingAddressANote: '',
  mailingAddressB: '',
  mailingAddressBNote: '',
  relatedFiles: '',
  fileType: '',
};

const kycConfig = {
  cb: {
    info: createKycInfo(),
    result: createKycResult(),
  },
  ca: {
    info: createKycInfo(),
    result: createKycResult(),
  },
  cl: {
    info: createKycInfo(),
    result: createKycResult(),
  },
};

const virtualOfficeConfig = {
  servicePlan: '',
  receivingLocation: '',
  servicePeriod: '',
  pickupLocation: '',
  mailNotification: '',
  emailOrPhone: '',
  nextPaymentDate: '',
  planStartDate: '',
  additionalService: '',
  directory: '',
  directoryApplicationDate: '',
  companyChopStorage: '',
  registeredDirectorAddress: '',
  mailboxForAccounting: '',
  TDeposit: '',
  planDeposit: '',
  totalAmount: '',
  promotionDiscount: '',
  invoiceMethod: '',
  specialDiscount: '',
  mailRemarkHistory: '',
  planHistory: '',
  nameListStorage: '',
  storageServiceApplicationDate: '',
  nameListReceiver: '',
  mailForwarding: '',
  mailForwardingAddress: '',
};

const servicedOfficeConfig = {
  roomNumber: '',
  planDeposit: '',
  agreementStartDate: '',
  agreementEndDate: '',
  printingPassword: '',
  iddPassword: '',
  roomPassword: '',
  additionalAddressServiceSob: '',
  specialOffer: '',
  remark: '',
  planHistory: '',
};

const stopPlanConfig = {
  mailStopDate: '',
  virtualStopDate: '',
  faxStopDate: '',
  stopRemarks: '',
  depositRefundAmount: '',
  depositRefundDate: '',
  refundDetails: '',
};

const virtualCallConfig = {
  isStopped: '',
  virtualPhoneNumber: '',
  faxNumber: '',
  callName: '',
  answeringMethod: '',
  callForwarding: '',
  voicemail: '',
  callRemark: '',
  callHistory: '',
  callNumber:'',
};

const otherConfig = {
  customerSource: '',
  unsubscribe: '',
  remark: '',
};

const company = ref({
  fileDate: getFormattedDate(),
  serviceNumber: '',
  serviceNumberPrefix: '',
  fileNumberSuffix: '',
  groupOrAgentNumber: '',
  nameZh: '',
  nameEn: '',
  extra: {
    service: serviceConfig,
    branches: [],
    logs: [],
    info: companyInfoConfig,
    kyc: kycConfig,
    virtualOffice: virtualOfficeConfig,
    servicedOffice: servicedOfficeConfig,
    stopPlan: stopPlanConfig,
    virtualCall: virtualCallConfig,
    other: otherConfig,
  },
  contactIds: [],
  contacts: [],
  structures: [],
});

export default company;
