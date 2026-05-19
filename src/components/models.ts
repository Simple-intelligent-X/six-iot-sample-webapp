/****************************Label related common interface ****************************/
export interface BasicLabel {
  universalLabel?: string;
  imageSize?: string;

  dateMonths?: string[];
  dateMonthsShort?: string[];
  dateDays?: string[];
  dateDaysShort?: string[];
  datePopClose?: string;
  createAt?: string;
  updateAt?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function initBasicLabel(label: BasicLabel, t?: any) {
  label.universalLabel = 'universalLabel';
  label.dateMonths = [
    t('month_jan'),
    t('month_feb'),
    t('month_mar'),
    t('month_apr'),
    t('month_may'),
    t('month_june'),
    t('month_july'),
    t('month_aug'),
    t('month_sept'),
    t('month_oct'),
    t('month_nov'),
    t('month_dec'),
  ];

  label.dateMonthsShort = [
    t('month_jan'),
    t('month_feb'),
    t('month_mar'),
    t('month_apr'),
    t('month_may'),
    t('month_june'),
    t('month_july'),
    t('month_aug'),
    t('month_sept'),
    t('month_oct'),
    t('month_nov'),
    t('month_dec'),
  ];

  label.dateDays = [
    t('week_mon'),
    t('week_tue'),
    t('week_wed'),
    t('week_thu'),
    t('week_fri'),
    t('week_sat'),
    t('week_sun'),
  ];
  label.dateDaysShort = [
    t('week_mon'),
    t('week_tue'),
    t('week_wed'),
    t('week_thu'),
    t('week_fri'),
    t('week_sat'),
    t('week_sun'),
  ];
  label.datePopClose = t('date_popup_close');
  label.imageSize = t && t('file_size') ? t('file_size') : 'File size';
  label.createAt = t && t('create_at') ? t('create_at') : 'Create at:';
  label.updateAt = t && t('update_at') ? t('update_at') : 'Update at:';
}

/****************************PagableRequest interface ****************************/
export interface PagableRequest {
  search?: string;
  orgId?: string;
  orgName?: string;

  pageStartIndex: number;
  pageCurrentIndex: number;
  pageSize: number;
  pageTotal: number;
}

/****************************Table related common interface ****************************/
export interface TableRow<T> {
  instance?: T;
}

export interface TableColumn<S extends TableRow<T>, T> {
  /**
   * Unique id, identifies column, (used by pagination.sortBy, 'body-cell-[name]' slot, ...)
   */
  name: string;
  /**
   * Label for header
   */
  label: string;
  /**
   * Row Object property to determine value for this column or function which maps to the required property
   * @param row The current row being processed
   * @returns Value for this column
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  field: string | ((row: S) => any);
  /**
   * If we use visible-columns, this col will always be visible
   */
  required?: boolean;
  /**
   * Horizontal alignment of cells in this column
   * Default value: right
   */
  align?: 'left' | 'right' | 'center';
  /**
   * Tell QTable you want this column sortable
   */
  sortable?: boolean;
  /**
   * Compare function if you have some custom data or want a specific way to compare two rows
   * @param a Value of the first comparison term
   * @param b Value of the second comparison term
   * @param rowA Full Row object in which is contained the first term
   * @param rowB Full Row object in which is contained the second term
   * @returns Comparison result of term 'a' with term 'b'. Less than 0 when 'a' should come first; greater than 0 if 'b' should come first; equal to 0 if their position must not be changed with respect to each other
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sort?: (a: any, b: any, rowA: any, rowB: any) => number;
  /**
   * Set column sort order: 'ad' (ascending-descending) or 'da' (descending-ascending); Overrides the 'column-sort-order' prop
   * Default value: ad
   */
  sortOrder?: 'ad' | 'da';
  /**
   * Function you can apply to format your data
   * @param val Value of the cell
   * @param row Full Row object in which the cell is contained
   * @returns The resulting formatted value
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  format?: (val: any, row: any) => any;
  /**
   * Style to apply on normal cells of the column
   * @param row The current row being processed
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  style?: string | ((row: any) => string);
  /**
   * Classes to add on normal cells of the column
   * @param row The current row being processed
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  classes?: string | ((row: any) => string);
  /**
   * Style to apply on header cells of the column
   */
  headerStyle?: string;
  /**
   * Classes to add on header cells of the column
   */
  headerClasses?: string;
}

/****************************Property interface ****************************/
export interface Property {
  name: string;
  value: string;
}

export interface PropertyTable {
  title: string;
  columns: PropertyTableColumn[];
  rows?: PropertyTableRow[];
  pagination: {
    sortBy: string;
    descending: boolean;
    page: number;
    rowsPerPage: number;
  };
}

export interface PropertyTableRow extends TableRow<Property> {
  propName?: string;
  propValue?: string;
}

export type PropertyTableColumn = TableColumn<PropertyTableRow, Property>;
