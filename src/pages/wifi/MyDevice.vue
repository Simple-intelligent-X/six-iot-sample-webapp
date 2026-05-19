<template>
  <div v-if="displayMyDevices">
    <div class="page-action-bar" v-if="includingSearchBar">
      <div :class="!isInDialog
        ? 'q-pr-sm action-item-search'
        : 'q-pr-sm action-item-search-in-dialog'
        ">
        <q-item-label caption>{{ searchParamsLabel.search }}</q-item-label>
        <q-input v-model="searchParams.search" outlined dense placeholder>
          <template v-slot:append>
            <q-btn round dense flat icon="search" @click.stop="loadDevices(true)" />
          </template>
        </q-input>
      </div>
    </div>

    <div :class="appendPagePanelContentClass ? 'devicelist-page-panel-content' : null">
      <div v-if="isLoading">
        <div class="row flex flex-center q-pa-xl">
          <q-spinner-cube color="primary" size="2em" />
        </div>
      </div>

      <div v-else>
        <div>
          <!-- v-on:vnode-updated="tableNodeUpdate()" -->
          <q-table :title="tableTitle" :rows="rows" :columns="columns" row-key="no" flat v-model:pagination="pagination"
            hide-pagination bordered :class="!isInDialog ? 'devicelist-table' : 'prodlist-table'" wrap-cells
            separator="horizontal" :no-data-label="textTableNoData">

            <template v-slot:top>
              <div class="table-top-caption">
                {{ textTotalRecord }} ({{ totalElements }})
              </div>
            </template>

            <!--customize the header with 'header' slot-->
            <template v-slot:header="props">
              <q-tr :props="props">
                <q-th v-for="col in props.cols" :key="col.name" :props="props">
                  {{ col.label }}
                </q-th>
                <q-th v-if="includingActionBar" align="center">{{
                  textTableColAction
                }}</q-th>
              </q-tr>
            </template>

            <!--customize the the body with 'body' slot-->
            <template v-slot:body="props">
              <q-tr :props="props" @click="showDeviceDetail(props.row.device)" class="clickable-tr">

                <q-td v-for="col in props.cols" :key="col.name" :props="props">
                  <img :src="col.value" height="100" v-if="col.name == 'icon'" />
                  <span v-else>
                    {{ col.value }}
                  </span>
                </q-td>

                <q-td v-if="includingActionBar" class="left-seperator">
                </q-td>
              </q-tr>
            </template>
          </q-table>
          <div class="row q-gutter-lg">
            <div class="col q-pa-lg flex flex-center">
              <q-pagination v-model="searchParams.pageCurrentIndex" :max="searchParams.pageTotal" direction-links
                boundary-links icon-first="skip_previous" icon-last="skip_next" icon-prev="fast_rewind"
                icon-next="fast_forward" ellipses max-pages="5" @update:model-value="loadDevices(false)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="displayLed">
    <LedDevice @update:model-back-value="backFromLed"></LedDevice>
  </div>
</template>

<script lang="ts">
import {
  ref,
  reactive,
  defineComponent,
  onMounted,
  Ref,
  toRef
} from 'vue';
import { useQuasar } from 'quasar';
import { Device, SearchDevicesResult } from 'pages/device/models';
import { DeviceService } from 'pages/device/service';
import { Util } from 'components/service';
import { useMultiLangs } from 'src/components/langs';
import { Config } from 'src/config';
import LedDevice from './LedDevice.vue';

export default defineComponent({
  components: {
    LedDevice
  },

  props: {
    orgId: {
      type: String,
      required: false,
    },

    service: {
      type: DeviceService,
      required: false,
    },

    includingSearchBar: {
      type: Boolean,
      required: false,
      default: false,
    },

    appendPagePanelContentClass: {
      type: Boolean,
      required: false,
      default: true,
    },

    isInDialog: {
      type: Boolean,
      required: false,
      default: false,
    },

    includingActionBar: {
      type: Boolean,
      required: false,
      default: false,
    }
  },

  emit: [
    'update:modelForDetailValue',
  ],

  setup(props, { emit }) {
    const { t } = useMultiLangs();

    const $q = useQuasar();

    const isLoading = ref(false);

    const displayMyDevices = ref(true);
    const displayLed = ref(false);

    // const filter: Ref<'inSpecificOrg' | 'inDescendOrgs' | undefined> =
    //   ref(undefined);

    const service = reactive(new DeviceService());
    service.init();

    const searchDevicesResult = ref(service.searchDevicesResult.content);
    const tableTitle = ref(service.searchDevicesTable.title);

    const totalElements = ref(0);
    const columns = service.searchDevicesTable.columns;
    const rows = ref(service.searchDevicesTable.rows);
    const pagination = ref({
      sortBy: 'label',
      descending: false,
      page: ref(service.searchParams.pageCurrentIndex),
      rowsPerPage: ref(service.searchParams.pageSize),
    });

    function useProps(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      props: any,
      serviceProp: Ref<DeviceService | undefined>
    ) {
      if (serviceProp.value) {
        service.searchParams = serviceProp.value.searchParams;
      }
    }

    useProps(
      props,
      toRef(props, 'service')
    );

    //onMounted should be put in the setup() function, otherwise it will not be executed
    onMounted(() => {
      loadDevices(false);
    });

    function loadDevices(newSearch: boolean) {
      if (isLoading.value) {
        console.debug('is loading, returned directly');
        return;
      }
      isLoading.value = true;

      if (newSearch) {
        service.searchParams.pageCurrentIndex = 1;
      }

      searchDevicesResult.value = [];

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let successHandler = (result: any) => {
        const _result: SearchDevicesResult = result;
        searchDevicesResult.value = _result.content;
        service.searchParams.pageCurrentIndex = _result.number
          ? _result.number + 1
          : 1;
        service.searchParams.pageTotal = _result.totalPages
          ? _result.totalPages
          : 1;
        totalElements.value = _result.totalElements ? _result.totalElements : 0;

        if (_result.content) {
          rows.value = [];
          let no =
            1 +
            (service.searchParams.pageCurrentIndex - 1) *
            service.searchParams.pageSize;
          _result.content.forEach((device) => {
            rows.value?.push({
              device: device,
              product: device.product,
              no: no++,
              id: device.id,
              deviceGlobalUuid: device.deviceGuid
            });
          });
        }
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let errorHandler = (e: any) => {
        Util.notifyError(
          $q,
          t('device_notify_load_devices_fail') +
          (e?.response?.data ? e?.response?.data : '')
        );
      };

      let finalHandler = () => {
        console.debug('show product list page');
        isLoading.value = false;
      };

      service.searchDevices(successHandler, errorHandler, finalHandler);
    }

    function showDeviceDetail(device: Device) {
      emit('update:modelForDetailValue', device);
      Config.productId = device.product.id;
      Config.deviceGuid = device.deviceGuid;
      displayMyDevices.value = false;
      displayLed.value = true;
    }

    function backFromLed() {
      displayMyDevices.value = true;
      displayLed.value = false;
    }

    return {
      textTableNoData: t('table_no_data'),
      textTableColAction: t('comp_table_col_action'),
      textTotalRecord: t('table_total_record'),
      isLoading,
      loadDevices,

      searchParamsLabel: service.searchParamsLabel,
      searchParams: service.searchParams,
      table: service.searchDevicesTable,
      searchDevicesResult,
      tableTitle,
      totalElements,
      //for table
      columns,
      rows,
      pagination,
      displayMyDevices,
      showDeviceDetail,
      displayLed,
      backFromLed
    };
  },
});
</script>
