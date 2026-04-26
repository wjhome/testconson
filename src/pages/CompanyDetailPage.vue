<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justifty-content-center align-items-center w-100">
      <b-button
        variant="light"
        @click="$route.params.id == 'create' ? $bvModal.show('leave-confirm-modal') : $router.go(-1)"
        >&lsaquo;</b-button
      >
      <div class="d-flex justify-content-between w-100">
        <h4 class="m-2" v-if="$route.params.id == 'create'">新增公司</h4>
        <template v-else-if="$route.params.action == 'edit'">
          <h4 class="m-2">修改公司</h4>
        </template>
        <h4 class="m-2" v-else>查看公司詳情</h4>
      </div>
    </div>

    <div style="position: sticky; top: 57px; z-index: 1000; background-color: white">
      <b-nav pills>
        <b-nav-item @click="showNav = 'companyInfo'" :active="showNav == 'companyInfo' ?? false">1.公司資料</b-nav-item>
        <!-- <b-nav-item @click="showNav = 'personalInfo'" :active="showNav == 'personalInfo' ?? false"
          >2.個人資料</b-nav-item
        > -->
        <b-nav-item @click="showNav = 'dueDiligence'" :active="showNav == 'dueDiligence' ?? false"
          >2.盡職審查</b-nav-item
        >
        <b-nav-item @click="showNav = 'cbService'" :active="showNav == 'cbService' ?? false">3.商務服務</b-nav-item>
        <b-nav-item @click="showNav = 'stopPlanDetails'" :active="showNav == 'stopPlanDetails' ?? false">
          4.Stop Details</b-nav-item
        >
        <b-nav-item @click="showNav = 'vcService'" :active="showNav == 'vcService' ?? false">5.電話服務</b-nav-item>
        <b-nav-item
          v-if="$route.params.id !== 'create'"
          @click="showNav = 'journalDetail'"
          :active="showNav == 'journalDetail' ?? false"
          >6.交易按金</b-nav-item
        >

        <div style="position: absolute; right: 0; background-color: #bbbbbb">
          <b-button v-if="$route.params.id == 'create'" variant="primary" @click="createCompanyItem">
            <b-icon class="mr-1" icon="check" />
            <span>儲存</span>
          </b-button>
          <div v-else-if="showNav == 'journalDetail'">
            <b-button variant="success" class="mr-2" @click="exportJournalExcel">
              <b-icon class="mr-1" icon="file-earmark-excel" />
              <span>匯出</span>
            </b-button>
            <b-button
              v-if="$route.params.action == 'view'"
              variant="warning"
              @click="$router.push(`/companies/${$route.params.id}/edit`)"
              >修改
            </b-button>

            <b-button v-if="journal" @click="updateJournal" variant="warning" v-show="$route.params.action == 'edit'">
              <b-icon class="mr-1" icon="check" /> <span>修改</span>
            </b-button>
            <b-button v-else variant="primary" @click="createNewJournal" v-show="$route.params.action == 'edit'">
              <b-icon class="mr-1" icon="plus" /> <span>新增交易按金</span>
            </b-button>
          </div>
          <b-button
            v-else-if="$route.params.action == 'view'"
            variant="warning"
            @click="$router.push(`/companies/${$route.params.id}/edit`)"
            >修改
          </b-button>
          <b-button v-else variant="warning" @click="updateCompanyItem" v-show="$route.params.action == 'edit'">
            <b-icon class="mr-1" icon="check" />
            <span>修改</span>
          </b-button>
        </div>
      </b-nav>
    </div>
    <div>
      <b-card class="mb-4 bg-light border-0">
        <CardHeader title="公司及服務資料">
          <b-form-group label="檔案日期" v-if="showNav == 'companyInfo'">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              v-model="company.fileDate"
            />
          </b-form-group>
        </CardHeader>

        <b-row>
          <b-col cols="4">
            <b-form-group label="商務號碼">
              <b-form-input v-model="company.serviceNumber" :disabled="$route.params.action == 'view'"> </b-form-input>
            </b-form-group>
          </b-col>
          <b-col cols="4">
            <b-form-group label="檔案號碼">
              <b-form-input v-if="$route.params.id !== 'create'" :value="company.fileNumber" readonly> </b-form-input>
              <b-form-input
                v-else
                v-model="company.fileNumberSuffix"
                placeholder="輸入Code"
                :disabled="$route.params.action == 'view'"
              />
            </b-form-group>
          </b-col>
          <template v-if="showNav == 'companyInfo'">
            <b-col cols="4">
              <b-form-group label="組別 / 中介編號">
                <b-form-input v-model="company.groupOrAgentNumber" :disabled="$route.params.action == 'view'" />
              </b-form-group>
            </b-col>
            <b-col cols="8">
              <b-form-group label="公司中文名">
                <b-form-input v-model="company.nameZh" :disabled="$route.params.action == 'view'" />
              </b-form-group>
            </b-col>
            <b-col cols="4">
              <b-form-group label="會員/取信編號">
                <b-form-input v-model="company.extra.info.retrievalCode" :disabled="$route.params.action == 'view'" />
              </b-form-group>
            </b-col>
            <b-col cols="8">
              <b-form-group label="公司英文名">
                <b-form-input v-model="company.nameEn" :disabled="$route.params.action == 'view'" />
              </b-form-group>
            </b-col>
            <b-col cols="4">
              <b-form-group label="會計組別">
                <v-select
                  :disabled="$route.params.action == 'view' || role.departmentType == 'cb'"
                  v-model="company.extra.info.team"
                  :options="accountingTaxationTeamOptions"
                />
              </b-form-group>
            </b-col>
          </template>
        </b-row>
      </b-card>
      <!-- extra.service -->
      <b-card v-if="showNav == 'companyInfo'" class="mb-4 bg-light border-0">
        <CardHeader title="服務使用情況"> </CardHeader>
        <b-row>
          <b-col>
            <b-form-group label="虛擬辦公室">
              <b-input-group class="d-flex flex-nowrap align-items-center">
                <v-select
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  style="width: 100%"
                  v-model="company.extra.service.virtualOffice.status"
                  :options="virtualOfficeStatusOptions"
                />
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  placeholder=""
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  v-model="company.extra.service.virtualOffice.date"
                  reset-button
                  style="width: 100%"
                />
                <v-select
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  style="width: 100%"
                  v-model="company.extra.service.virtualOffice.branch"
                  :options="virtualOfficeBranchOptions"
                />
              </b-input-group>
            </b-form-group>
            <b-form-group label="服務式辦公室">
              <b-input-group class="d-flex flex-nowrap align-items-center">
                <v-select
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  style="width: 100%"
                  v-model="company.extra.service.servicedOffice.status"
                  :options="serviceOfficeStatusOptions"
                />
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  placeholder=""
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  v-model="company.extra.service.servicedOffice.date"
                  reset-button
                  style="width: 100%"
                />
                <v-select
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  style="width: 100%"
                  v-model="company.extra.service.servicedOffice.branch"
                  :options="servicedOfficeBranchOptions"
                />
              </b-input-group>
            </b-form-group>
            <b-form-group label="其他服務">
              <b-input-group class="d-flex flex-nowrap align-items-center">
                <v-select
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  style="width: 100%"
                  v-model="company.extra.service.otherServices.status"
                  :options="otherServicesStatusOptions"
                />
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  placeholder=""
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  v-model="company.extra.service.otherServices.date"
                  reset-button
                  style="width: 100%"
                />
                <v-select
                  :disabled="
                    $route.params.action == 'view' || role.departmentType == 'ca' || role.departmentType == 'cl'
                  "
                  style="width: 100%"
                  v-model="company.extra.service.otherServices.branch"
                  :options="otherServicesBranchOptions"
                />
              </b-input-group> </b-form-group
          ></b-col>
          <b-col>
            <b-form-group label="會計及稅務">
              <b-input-group class="d-flex flex-nowrap align-items-center">
                <v-select
                  :disabled="$route.params.action == 'view' || role.departmentType == 'cb'"
                  style="width: 100%"
                  v-model="company.extra.service.accountingTaxation.status"
                  :options="accountingTaxationStatusOptions"
                />
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  placeholder=""
                  :disabled="$route.params.action == 'view' || role.departmentType == 'cb'"
                  v-model="company.extra.service.accountingTaxation.date"
                  reset-button
                  style="width: 100%"
                />
              </b-input-group>
            </b-form-group>
            <b-form-group label="秘書服務">
              <b-input-group class="d-flex flex-nowrap align-items-center">
                <v-select
                  :disabled="$route.params.action == 'view' || role.departmentType == 'cb'"
                  style="width: 100%"
                  v-model="company.extra.service.secretarialServices.status"
                  :options="secretarialServicesStatusOptions"
                />
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  placeholder=""
                  :disabled="$route.params.action == 'view' || role.departmentType == 'cb'"
                  v-model="company.extra.service.secretarialServices.date"
                  reset-button
                  style="width: 100%"
                />
              </b-input-group>
            </b-form-group>
            <b-form-group label="開公司">
              <b-input-group class="d-flex flex-nowrap align-items-center">
                <v-select
                  :disabled="$route.params.action == 'view' || role.departmentType == 'cb'"
                  style="width: 100%"
                  v-model="company.extra.service.companySetup.status"
                  :options="companySetupStatusOptions"
                />
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  placeholder=""
                  :disabled="$route.params.action == 'view' || role.departmentType == 'cb'"
                  v-model="company.extra.service.companySetup.date"
                  reset-button
                  style="width: 100%"
                />
              </b-input-group>
            </b-form-group>
          </b-col>
        </b-row>
      </b-card>

      <P1CompanyInfo
        v-if="showNav == 'companyInfo'"
        :companyInfo="company.extra.info"
        @update:companyInfo="company.extra.info = $event"
        :action="$route.params.action"
      />
      <!-- 公司架構 -->
      <b-card v-if="showNav == 'companyInfo'" class="mb-4 bg-light border-0">
        <CardHeader title="公司架構">
          <b-button :disabled="$route.params.action == 'view'" variant="primary" size="sm" @click="showStructureModal">
            <b-icon class="mr-1" icon="plus" />
            <span>新增</span>
          </b-button>
        </CardHeader>

        <b-row>
          <b-col cols="12">
            <b-table :fields="structureFields" :items="company.structures" class="bg-white">
              <template #cell(titles)="data">
                <v-select
                  :disabled="$route.params.action == 'view'"
                  :options="['東主', '董事', '股東', '秘書']"
                  v-model="data.item.extra.titles"
                  multiple
                  append-to-body
                >
                </v-select>
              </template>
              <!-- <template #cell(languages)="data">
                <v-select
                  :disabled="$route.params.action == 'view'"
                  :options="['中', '英']"
                  v-model="data.item.extra.languages"
                  multiple
                >
                </v-select>
              </template> -->
              <!-- <template #cell(certification)="data">
                <v-select
                  :disabled="$route.params.action == 'view'"
                  :options="['不適用', '親身會面', '視像會面', '持證件認證照片', '個人帳戶轉帳']"
                  v-model="data.item.extra.certification"
                  multiple
                  append-to-body
                >
                </v-select>
              </template> -->
              <template #cell(actions)="data">
                <div class="d-flex" style="width: 160px">
                  <b-button class="mr-2" variant="dark" size="sm" @click="showContactDetail(data.item.id)">
                    <b-icon icon="eye"></b-icon>
                    <span>查看</span>
                  </b-button>
                  <b-button
                    :disabled="$route.params.action == 'view'"
                    class="mr-2"
                    variant="danger"
                    size="sm"
                    @click="removeStructureItem(data.index)"
                  >
                    <b-icon class="mr-1" icon="trash" />
                    <span>刪除</span>
                  </b-button>
                </div>
              </template>
            </b-table>
          </b-col>
        </b-row>

        <CompanyStructureModal @addStructure="addStructureItem" />
      </b-card>
      <!-- 聯絡人 -->
      <b-card v-if="showNav == 'companyInfo'" class="mb-4 bg-light border-0">
        <CardHeader title="聯絡人">
          <b-button :disabled="$route.params.action == 'view'" variant="primary" size="sm" @click="showContactModal">
            <b-icon class="mr-1" icon="plus" />
            <span>加入聯絡人</span>
          </b-button>
        </CardHeader>

        <b-row>
          <b-col cols="12">
            <b-table :fields="fields" :items="company.contacts" class="bg-white">
              <template #cell(titles)="data">
                <v-select
                  :disabled="$route.params.action == 'view'"
                  :options="['東主', '董事', '股東', '秘書', '服務聯絡人']"
                  v-model="data.item.extra.titles"
                  multiple
                  append-to-body
                >
                </v-select>
              </template>
              <template #cell(contacts)="data">
                <v-select
                  :disabled="$route.params.action == 'view'"
                  :options="['CA', 'CL', 'CB Admin', 'CB User', 'Other']"
                  v-model="data.item.extra.contacts"
                  multiple
                  append-to-body
                >
                </v-select>
              </template>

              <!-- <template #cell(languages)="data">
                <v-select
                  :disabled="$route.params.action == 'view'"
                  :options="['中', '英']"
                  v-model="data.item.extra.languages"
                  multiple
                >
                </v-select>
              </template> -->
              <template #cell(certification)="data">
                <v-select
                  :disabled="$route.params.action == 'view'"
                  :options="['不適用', '親身會面', '視像會面', '持證件認證照片', '個人帳戶轉帳']"
                  v-model="data.item.extra.certification"
                  multiple
                >
                </v-select>
              </template>

              <!-- 新增：備註列自定义模板，添加滚动轴 -->
              <template #cell(remark)="data">
                <div class="remark-cell">
                  {{ data.item.remark || '-' }}
                </div>
              </template>

              <template #cell(actions)="data">
                <div class="d-flex" style="width: 160px">
                  <b-button class="mr-2" variant="dark" size="sm" @click="showContactDetail(data.item.id)">
                    <b-icon icon="eye"></b-icon>
                    <span>查看</span>
                  </b-button>
                  <b-button
                    :disabled="$route.params.action == 'view'"
                    class="mr-2"
                    variant="danger"
                    size="sm"
                    @click="removeContactItem(data.index)"
                  >
                    <b-icon class="mr-1" icon="trash" />
                    <span>刪除</span>
                  </b-button>
                </div>
              </template>
            </b-table>
          </b-col>
        </b-row>

        <CompanyContactModal @addContact="addContactItem" />
      </b-card>
      <CompanyBranchTable
        v-if="showNav == 'companyInfo'"
        :items="company.extra.branches"
        @updateBranches="company.extra.branches = $event"
      />
      <CompanyLogTable
        v-if="showNav == 'companyInfo'"
        :items="company.extra.logs"
        @updateLog="company.extra.logs = $event"
      />
    </div>

    <!-- <b-card v-if="showNav == 'companyInfo'" class="mb-4 bg-light border-0">
      <CardHeader title="聯絡人">
        <b-button :disabled="$route.params.action == 'view'" variant="primary" size="sm" @click="showContactModal">
          <b-icon class="mr-1" icon="plus" />
          <span>加入聯絡人</span>
        </b-button>
      </CardHeader>

      <b-row>
        <b-col cols="12">
          <b-table :fields="fields" :items="company.contacts" class="bg-white">
            <template #cell(titles)="data">
              <v-select
                :disabled="$route.params.action == 'view'"
                :options="['東主', '董事', '股東', '秘書', '服務聯絡人']"
                v-model="data.item.extra.titles"
                multiple
              >
              </v-select>
            </template>
            <template #cell(contacts)="data">
              <v-select
                :disabled="$route.params.action == 'view'"
                :options="['CA', 'CL', 'CB Admin', 'CB User', 'Other']"
                v-model="data.item.extra.contacts"
                multiple
              >
              </v-select>
            </template>

            <template #cell(actions)="data">
              <div class="d-flex" style="width: 160px">
                <b-button class="mr-2" variant="dark" size="sm" @click="showContactDetail(data.item.id)">
                  <b-icon icon="eye"></b-icon>
                  <span>查看</span>
                </b-button>
                <b-button
                  :disabled="$route.params.action == 'view'"
                  class="mr-2"
                  variant="danger"
                  size="sm"
                  @click="removeContactItem(data.index)"
                >
                  <b-icon class="mr-1" icon="trash" />
                  <span>刪除</span>
                </b-button>
              </div>
            </template>
          </b-table>
        </b-col>
      </b-row>

      <CompanyContactModal @addContact="addContactItem" />
    </b-card> -->
    <!-- P2PersonalInfo -->
    <P2PersonalInfo
      v-if="showNav == 'companyInfo'"
      :remark="company.extra.remark"
      :personInfo="company.extra.other"
      :companyInvoices="companyInvoices"
      @update:personInfo="company.extra.other = $event"
      :action="$route.params.action"
    />
    <!-- P3DueDiligence -->

    <P3DueDiligence
      v-if="showNav === 'dueDiligence'"
      :kyc="company.extra.kyc"
      @update:kyc="company.extra.kyc = $event"
      :action="$route.params.action"
    />

    <!-- P4BusinessServices -->
    <P4BusinessServices
      v-if="showNav == 'cbService'"
      :virtualOffice="company.extra.virtualOffice"
      @update:virtualOffice="company.extra.virtualOffice = $event"
      :servicedOffice="company.extra.servicedOffice"
      @update:servicedOffice="company.extra.servicedOffice = $event"
      :action="$route.params.action"
    />
    <!-- P5StopDetails -->
    <P5StopDetails
      v-if="showNav == 'stopPlanDetails'"
      :stopPlan="company.extra.stopPlan"
      @update:stopPlan="company.extra.stopPlan = $event"
      :action="$route.params.action"
    />
    <!-- P6TelephoneServices -->
    <P6TelephoneServices
      v-if="showNav == 'vcService'"
      :virtualCall="company.extra.virtualCall"
      @update:virtualCall="company.extra.virtualCall = $event"
      :action="$route.params.action"
    />
    <!-- P7JournalDetail -->
    <template>
      <JournalDetailPage v-if="showNav == 'journalDetail'" ref="journalRef" />
    </template>

    <b-modal id="contact-modal" size="xl" hide-footer hide-header no-close-on-backdrop no-close-on-esc>
      <ContactDetailPage :contactId="contactId" :action="action"></ContactDetailPage>
    </b-modal>

    <b-modal id="leave-confirm-modal" title="確認離開" @ok="createCompanyItem" ok-title="確認" cancel-title="取消">
      <p>資料尚未儲存, 是否確認儲存及離開頁面?</p>
    </b-modal>
  </b-container>
</template>

<script setup>
import { createCompany, deleteCompany, getCompany, updateCompany } from '@/api/contact/company';
import { listJournalsByKey } from '@/api/journal';
import { createJournal } from '@/api/journal';
import { listInvoicesByCompany } from '@/api/receipt/invoice';
import Header from '@/components/Header.vue';
import P1CompanyInfo from '@/components/P1CompanyInfo.vue';
import P2PersonalInfo from '@/components/P2PersonalInfo.vue';
import P3DueDiligence from '@/components/P3DueDiligence.vue';
import P4BusinessServices from '@/components/P4BusinessServices.vue';
import P5StopDetails from '@/components/P5StopDetails.vue';
import P6TelephoneServices from '@/components/P6TelephoneServices.vue';
import CompanyContactModal from '@/components/modals/CompanyContactModal.vue';
import CompanyStructureModal from '@/components/modals/CompanyStructureModal.vue';
import CompanyBranchTable from '@/components/tables/CompanyBranchTable.vue';
import CompanyLogTable from '@/components/tables/CompanyLogTable.vue';
import { useBvModal } from '@/composables/bvModal';
import ContactDetailPage from '@/pages/ContactDetailPage.vue';
import { globalStore, useApiStore, userLogin } from '@/store/';
import company from '@/utils/company.js';
import { storeToRefs } from 'pinia';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

import JournalDetailPage from './JournalDetailPage.vue';

const user = userLogin();
const { staff } = storeToRefs(user);
const apiStore = useApiStore();
const {
  virtualOfficeStatusOptions,
  serviceOfficeStatusOptions,
  otherServicesStatusOptions,
  accountingTaxationStatusOptions,
  secretarialServicesStatusOptions,
  companySetupStatusOptions,
  virtualOfficeBranchOptions,
  servicedOfficeBranchOptions,
  otherServicesBranchOptions,
  accountingTaxationTeamOptions,
  secretarialServicesTeamOptions,
  companySetupTeamOptions,
} = globalStore();
const router = useRouter();
const route = useRoute();
const bvModal = useBvModal();
const role = ref(staff.value.role);
const action = ref('');
const contactId = ref(0);
const journal = ref({});
const journalRef = ref(null);
const showNav = ref('companyInfo');
const companyInvoices = ref([]);
const fields = [
  { key: 'contacts', label: '部門聯絡人', thStyle: 'width: 20%', thClass: 'text-nowrap' },
  { key: 'titles', label: '公司身份', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  { key: 'nameEn', label: '英文名稱', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  { key: 'nameZh', label: '中文名稱', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  { key: 'phoneNumber', label: '電話號碼', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  { key: 'emailAddress', label: '電郵地址', thStyle: 'width: 15%', thClass: 'text-nowrap' },
  // { key: 'idCard', label: '身份證號碼', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  // { key: 'passportNumber', label: '護照號碼', thClass: 'text-nowrap' },
  // { key: 'passportExpiryDate', label: '護照到期日', thClass: 'text-nowrap' },
  { key: 'preferredLanguage', label: '常用語言', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  // { key: 'certification', label: '認證', thStyle: 'width: 15%', thClass: 'text-nowrap' },
  { key: 'remark', label: '備註', thStyle: 'width: 30%', thClass: 'text-nowrap' },
  { key: 'actions', label: '操作', thStyle: 'width: 15%', thClass: 'text-nowrap', stickyColumn: true },
];

const structureFields = [
  { key: 'titles', label: '公司身份', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  { key: 'nameEn', label: '英文名稱', thStyle: 'width: 15%' },
  { key: 'nameZh', label: '中文名稱', thStyle: 'width: 10%' },
  { key: 'idCard', label: '身份證號碼', thStyle: 'width: 10%' },
  { key: 'passportNumber', label: '護照號碼', thStyle: 'width: 10%' },
  { key: 'passportExpiryDate', label: '護照到期日', thStyle: 'width: 10%' },
  { key: 'preferredLanguage', label: '常用語言', thStyle: 'width: 10%', thClass: 'text-nowrap' },
  { key: 'certificationType', label: '認證', thStyle: 'width: 15%', thClass: 'text-nowrap' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%', thClass: 'text-nowrap', stickyColumn: true },
];

const createCompanyItem = async () => {
  const body = company.value;
  const companyResult = await apiStore.handleApiCall(() => createCompany(body), '新增公司成功', '新增公司失敗');
  await apiStore.handleApiCall(
    () => createJournal({ companyId: companyResult.id }),
    '新增交易按金成功',
    '新增交易按金失敗'
  );
  router.push('/companies');
};

const updateCompanyItem = async () => {
  const body = company.value;
  await apiStore.handleApiCall(() => updateCompany(route.params.id, body), '修改公司成功', '修改公司失敗');
  router.push('/companies');
};

const removeCompanyItem = async id => {
  await apiStore.handleApiCall(() => deleteCompany(id), '刪除公司成功', '刪除公司失敗');
  router.push('/companies');
};
//公司架構
const showStructureModal = () => {
  bvModal.show('company-structure-modal');
};

const addStructureItem = structure => {
  company.value.structures.push(structure);
  bvModal.hide('company-structure-modal');
};

const removeStructureItem = index => {
  company.value.structures.splice(index, 1);
};

//聯絡人
const showContactModal = () => {
  bvModal.show('company-contact-modal');
};

const showContactDetail = id => {
  contactId.value = id;
  action.value = 'view';
  bvModal.show('contact-modal');
};

const addContactItem = contact => {
  company.value.contacts.push(contact);
  bvModal.hide('company-contact-modal');
};

const removeContactItem = index => {
  company.value.contacts.splice(index, 1);
};

const exportJournalExcel = async () => {
  if (journalRef.value) {
    await journalRef.value.exportJournalExcel();
  }
};

const createNewJournal = async () => {
  const journalBody = {
    companyId: company.value.id,
  };
  await apiStore.handleApiCall(() => createJournal(journalBody), '新增交易按金成功', '新增交易按金失敗');
  router.go(0);
};

const updateJournal = async () => {
  if (journalRef.value) {
    await journalRef.value.update();
  }
};

onMounted(async () => {
  company.value = {
    fileDate: new Date(),
    serviceNumber: '',
    serviceNumberPrefix: '',
    fileNumberSuffix: '',
    groupOrAgentNumber: 'N/A',
    nameZh: '',
    nameEn: '',
    extra: {
      info: {
        team: '',
        retrievalCode: '',
      },
      service: {
        virtualOffice: { status: '', date: '', branch: '' },
        servicedOffice: { status: '', date: '', branch: '' },
        otherServices: { status: '', date: '', branch: '' },
        accountingTaxation: { status: '', date: '' },
        secretarialServices: { status: '', date: '' },
        companySetup: { status: '', date: '' },
      },
      branches: [],
      logs: [],
      kyc: {
        cb: {
          info: {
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
          },
          result: {
            clientActivityRecord: '',
            clientSourceRiskLevel: '',
            businessRiskLevel: '',
            frequentMonitoring: '',
            searchDate: '',
            reviewer: '',
          },
        },
        ca: {
          info: {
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
          },
          result: {
            clientActivityRecord: '',
            clientSourceRiskLevel: '',
            businessRiskLevel: '',
            frequentMonitoring: '',
            searchDate: '',
            reviewer: '',
          },
        },
        cl: {
          info: {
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
          },
          result: {
            clientActivityRecord: '',
            clientSourceRiskLevel: '',
            businessRiskLevel: '',
            frequentMonitoring: '',
            searchDate: '',
            reviewer: '',
          },
        },
      },
      virtualOffice: {},
      servicedOffice: {},
      virtualCall: {},
      stopPlan: {},
      remark: '',
      other: {},
    },
    contacts: [],
    structures: [],
  };

  if (route.params.id !== 'create') {
    const result = await apiStore.handleApiCall(
      () => getCompany(route.params.id)
      //  '獲取公司成功',
      // '獲取公司失敗'
    );
    const journalResult = await apiStore.handleApiCall(
      () => listJournalsByKey('companyId', route.params.id)
      // '獲取公司交易按金成功',
      // '獲取公司交易按金失敗'
    );
    journal.value = journalResult.records[0];
    company.value = result;
    const invoicesResult = await apiStore.handleApiCall(
      () => listInvoicesByCompany(route.params.id)
      // '獲取公司收據成功',
      // '獲取公司收據失敗'
    );
    console.log('invoicesResult', invoicesResult.value);
    companyInvoices.value = invoicesResult.records;
  }
});
</script>

<style scoped>
/* 備註列滚动样式 */
:deep(.remark-cell) {
  max-height: 80px; /* 限制单元格高度 */
  overflow-y: auto; /* 垂直滚动 */
  padding: 4px 8px;
  word-break: break-all; /* 自动换行，避免横向溢出 */
  border-radius: 4px;
  background-color: #f9f9f9;
}

/* 优化滚动条样式（可选，提升美观度） */
:deep(.remark-cell::-webkit-scrollbar) {
  width: 6px;
}
:deep(.remark-cell::-webkit-scrollbar-track) {
  background: #f1f1f1;
  border-radius: 3px;
}
:deep(.remark-cell::-webkit-scrollbar-thumb) {
  background: #ccc;
  border-radius: 3px;
}
:deep(.remark-cell::-webkit-scrollbar-thumb:hover) {
  background: #999;
}
</style>
