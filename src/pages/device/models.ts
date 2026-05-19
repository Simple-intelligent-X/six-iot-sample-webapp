import {
  BasicLabel,
  PagableRequest,
  TableRow,
  TableColumn,
  Property
} from 'components/models';

export interface Product {
  id: string;
  name: string;
  productKey: string;
  note: string;
  category: string;
  categoryLabel?: string;
  state: string;
  stateLabel?: string;
  sku?: string;
  module: string;
  moduleLabel?: string;
  icon?: string;
  props?: Property[]
}

export interface Device {
  id: string,
  deviceGuid: string,
  product: Product;
}

export interface DeviceSearchParams extends PagableRequest {
  searchPanelOpen: boolean;
  search: string;
}

export interface SearchDevicesResult {
  content: Device[] | null;
  totalPages?: number;
  number?: 0;
  totalElements?: number;
}

export interface DeviceSearchParamsLabel extends BasicLabel {
  search: string;
  labelName: string;
}

export interface DeviceTable {
  title: string;
  columns: DeviceTableColumn[];
  rows?: DeviceTableRow[];
}

export interface DeviceTableRow extends TableRow<Device> {
  device: Device;
  product: Product;
  no?: number;
  id?: string;
  deviceGlobalUuid: string;
}

export type DeviceTableColumn = TableColumn<DeviceTableRow, Device>;
