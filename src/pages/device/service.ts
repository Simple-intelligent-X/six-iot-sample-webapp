import {
  DeviceSearchParams,
  DeviceSearchParamsLabel,
  DeviceTable,
  SearchDevicesResult
} from 'pages/device/models';

import { initBasicLabel } from 'components/models';
import { api } from 'src/boot/axios';
import { oidc } from 'src/boot/oidc';
import { useMultiLangs } from 'src/components/langs';

export class DeviceService {
  searchParamsLabel: DeviceSearchParamsLabel;
  searchParams: DeviceSearchParams;
  searchDevicesResult: SearchDevicesResult;
  searchDevicesTable: DeviceTable;
  static deviceSearchURL = '/iot/device/user/devices';

  constructor() {
    const { t } = useMultiLangs();

    this.searchParams = {
      searchPanelOpen: true,
      search: '',
      pageStartIndex: 1,
      pageCurrentIndex: 1,
      pageTotal: 1,
      pageSize: 0,
    };

    this.searchParamsLabel = {
      search: t('device_search_devices_label_keyword'),
      labelName: 'DeviceService.searchParamsLabel',
    };
    initBasicLabel(this.searchParamsLabel, t);
    this.searchDevicesResult = { content: null };

    this.searchDevicesTable = {
      title: t('device_comp_table_title'),
      columns: [
        {
          name: 'no',
          required: true,
          label: t('device_comp_table_col_no'),
          align: 'left',
          field: (row) => row.no,
          format: (val) => `${val}`,
          sortable: true,
        },
        {
          name: 'id',
          required: true,
          label: t('device_comp_table_col_guid'),
          align: 'left',
          field: (row) => row.deviceGlobalUuid,
          format: (val) => `${val}`,
          sortable: true,
        },
        {
          name: 'name',
          required: true,
          label: t('device_comp_table_col_prod_name'),
          align: 'left',
          field: (row) => row.product.name,
          format: (val) => `${val}`,
          sortable: true,
        },
        {
          name: 'icon',
          required: true,
          label: t('device_comp_table_col_prod_icon'),
          align: 'left',
          field: (row) => row.product.icon,
          format: (val) => `${val}`,
          sortable: true,
        },
        {
          name: 'module',
          required: true,
          label: t('device_comp_table_col_module'),
          align: 'left',
          field: (row) => row.product.moduleLabel,
          format: (val) => `${val}`,
          sortable: true,
        }
      ],
    };
  }

  init() {
    console.debug('init');
    this.searchParams.pageCurrentIndex = 1;
  }

  filterHttpParams() {
    return {
      search: this.searchParams.search,
      pageCurrentIndex: this.searchParams.pageCurrentIndex,
    };
  }

  searchDevices(
    thenFun?: (result: object) => void,
    catchFun?: (e: object) => void,
    finalFun?: () => void
  ) {
    console.debug('searchDevices: ' + JSON.stringify(this.searchParams));
    api.get(DeviceService.deviceSearchURL, {
      params: this.filterHttpParams(),
      headers: {
        Authorization: 'Bearer ' + oidc.accessToken,
      },
    }).then((response) => {
      this.searchDevicesResult = response.data;
      if (thenFun) {
        thenFun(response.data);
      }
    }).catch((e) => {
      if (catchFun) {
        catchFun(e);
      }
    }).finally(() => {
      if (finalFun) {
        finalFun();
      }
    });
  }
}
