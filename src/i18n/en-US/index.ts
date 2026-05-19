// This is just an example,
// so you can safely delete all default props below
import { Config } from 'src/config';

export default {
  navbar_product_name: 'SiX IoT sample APP',

  //comp table
  comp_table_col_action: 'Action',

  //main menu
  main_menu_wifi_device_title: 'WiFi Device',
  main_menu_wifi_device_caption: 'WiFi Device...',

  main_menu_zigbee_device_title: 'Zigbee Device',
  main_menu_zigbee_device_caption: 'Zigbee Device...',

  main_menu_ble_device_title: 'BLE Device',
  main_menu_ble_device_caption: 'BLE Device...',

  notify_action_is_in_execution: 'There is another action is in execution, please wait response first!',


  wifi_tab_bind_device: 'Provision Device',
  wifi_tab_my_device: 'My Devices',

  bind_deivce_title: 'Provision Device Mode',
  bind_device_prompt: 'Select different connection mode to connect device to internet and bind it with app user!',
  bind_device_softap: 'SoftAP',
  bind_device_smart_config: 'Smart Config',
  bind_device_blufi: 'BLE Pair(Blufi)',

  softap_page_title: 'Please follow below steps to pair device through SoftAP:',
  softap_page_step1: '1, Bootstrap device and set device in SoftAP mode.',
  softap_page_step2: '2, Device will setup a soft Access Point(SSID) for connection. (for the product, normally it will print the SSID/password in product manual).',
  softap_page_step3: '3, Connect your paring device e.g. Phone(PC, or PAD) to the SSID/Password.',
  softap_page_step4: '4, Submit SSID/Password.',
  softap_page_step5: '5, Wait for the pair process.',
  softap_page_step6: '6, After successful pair, switch your pairing device(PC or Mobile phone)to public AP.',
  softap_submit_credentials_title: 'Please submit SSID/Password of public AP to device:',

  blufi_page_step1: 'Pair through BLE, please use the SiX sample native app or SDK to pair the device!',

  softap_ssid: 'SSID',
  softap_password: 'Passwrod',
  scanning_softap_device_fail: 'Device can not be discovered, please set device in SoftAp mode as instruction!',
  scanning_device: 'Scanning device... ...',
  submit_ap_credentials_succeed: 'Submit AP credentials info to device succeed!',
  submit_ap_credentials_fail: 'Submit AP credentials info to device fail',
  bind_device_success_prompt: 'Bind device to user succeed, please swtich your network to public one to continue to use the app!',
  device_bind_info_prompt: 'Below is the device binding details:',

  device_bind_info_key_device_guid: 'Device GUID:',
  device_bind_info_key_user_guid: 'User GUID:',
  device_bind_info_key_product_name: 'Product Name:',

  device_search_devices_label_keyword: 'Keyword: ',
  device_comp_table_title: 'My Devices',
  device_comp_table_col_no: 'No.',
  device_comp_table_col_guid: 'Device GUID',
  device_comp_table_col_prod_name: 'Product name',
  device_comp_table_col_prod_icon: 'Product icon',
  device_comp_table_col_module: 'Connectivity module',

  device_notify_load_devices_fail: 'Load bound devices fail: ',

  smart_config_page_title: '',
  smart_config_page_step1: '',
  submit: 'Submit',
  back: 'Back',

  //date
  month_jan: 'Jan.',
  month_feb: 'Feb.',
  month_mar: 'Mar.',
  month_apr: 'Apr.',
  month_may: 'May',
  month_june: 'June',
  month_july: 'July',
  month_aug: 'Aug.',
  month_sept: 'Sept.',
  month_oct: 'Oct.',
  month_nov: 'Nov.',
  month_dec: 'Dec.',

  week_mon: 'Mon.',
  week_tue: 'Tue.',
  week_wed: 'Wed.',
  week_thu: 'Thu.',
  week_fri: 'Fri.',
  week_sat: 'Sat.',
  week_sun: 'Sun.',

  date_popup_close: 'Close',

  //side menu
  side_menu_pwd: 'Password',
  side_menu_security_setting: 'Security Settings',
  side_menu_api_doc: 'API Doc',
  side_menu_help_center: 'Help Center',
  side_menu_about: 'About',
  side_menu_version: 'Version ' + Config.version,
  side_menu_logout: 'Logout',

  dialog_logout_confirm_btn: 'Confirm',
  dialog_logout_cancel_btn: 'Cancel',

  dialog_logout_title: 'Logout',
  dialog_logout_content: 'Will you logout?',


  //preset
  ok_btn: 'Ok',
  confirm_btn: 'Confirm',
  cancel_btn: 'Cancel',
  no_ops: 'No Ops',
  preset_content_prefix: 'This is a preset ',
  share_content_prefix: 'This is a share ',

  //step
  step_last_step: 'Last step',
  step_next_step: 'Next step',
  step_submit: 'Submit',
  step_save: 'Save',

  //basic label
  file_size: 'File size',
  create_at: 'Create at:',
  update_at: 'Update at:',

  //table
  table_no_data: 'No data available',
  table_col_label_attr_name: 'Attr name',
  table_col_label_attr_value: 'Attr value',
  table_col_label_prop_name: 'Property name',
  table_col_label_prop_value: 'Property value',
  table_total_record: 'Total: ',
};
