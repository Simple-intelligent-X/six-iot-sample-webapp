// This is just an example,
// so you can safely delete all default props below
import { Config } from 'src/config';

export default {
  navbar_product_name: 'IoT示例APP',

  //comp table
  comp_table_col_action: '操作',

  //main menu
  main_menu_wifi_device_title: 'WiFi 设备',
  main_menu_wifi_device_caption: 'WiFi 设备...',

  main_menu_zigbee_device_title: 'Zigbee 设备',
  main_menu_zigbee_device_caption: 'Zigbee 设备...',

  main_menu_ble_device_title: 'BLE 设备',
  main_menu_ble_device_caption: 'BLE 设备...',

  notify_action_is_in_execution: '另外的操作还在执行中, 请稍后!',

  wifi_tab_bind_device: '设备配网/绑定',
  wifi_tab_my_device: '我的设备',

  bind_deivce_title: '设备配网模式',
  bind_device_prompt: '选择不同的配网方式进行设备的配网并绑定设备到用户!',
  bind_device_softap: '设备路由器(SoftAP)',
  bind_device_smart_config: '智能配置(Smart Config)',
  bind_device_blufi: '低功耗蓝牙配网(Blufi)',

  softap_page_title: '请使用以下步骤进行SoftAP模式设备配网',
  softap_page_step1: '1, 开启设备并设置设置为SoftAP配网模式.',
  softap_page_step2: '2, 设备会新建一个软路由器(SSID)以供连接.(通常在产品说明书会说明该软路由器对应的SSID/密码).',
  softap_page_step3: '3, 连接展示“本页面”对应的配网终端(PC/手机)到第二步的SSID.',
  softap_page_step4: '4, 在“本页面”输入公网路由器的SSID/密钥并提交给设备.',
  softap_page_step5: '5, 等待配网结束.',
  softap_page_step6: '6, 设备配网成功后切换展示“本页面”对应的配网终端(PC/手机)回公共网络.',
  softap_submit_credentials_title: '请将公网路由器的SSID/密钥提交给设备:',

  blufi_page_step1: '低功耗蓝牙进行配网，请使用原生的移动app或者sdk去配网!',

  softap_ssid: '网路ID',
  softap_password: '密码',

  scanning_softap_device_fail: '不能扫描到设备, 请按照提示进行操作并将设备设置为SoftAP配网模式!',
  scanning_device: '扫描设备中... ...',
  submit_ap_credentials_succeed: '提交公网路由器连接信息到设备成功!',
  submit_ap_credentials_fail: '提交公网路由器连接信息到设备失败!',
  bind_device_success_prompt: '绑定设备到用户成功, 请切换回公网网路, 继续使用APP!',
  device_bind_info_prompt: '下面是设备绑定的详细信息:',
  device_bind_info_key_device_guid: '设备全局ID:',
  device_bind_info_key_user_guid: '用户全局ID:',
  device_bind_info_key_product_name: '产品名称:',

  device_search_devices_label_keyword: '关键字: ',
  device_comp_table_title: '我的设备',
  device_comp_table_col_no: '序列号',
  device_comp_table_col_guid: '设备GUID',
  device_comp_table_col_prod_name: '产品名称',
  device_comp_table_col_prod_icon: '产品图标',
  device_comp_table_col_module: '连接模组',

  device_notify_load_devices_fail: '加载绑定设备失败: ',

  smart_config_page_title: '',
  smart_config_page_step1: '',
  submit: '提 交',
  back: '返 回',

  //date
  month_jan: '1月',
  month_feb: '2月',
  month_mar: '3月',
  month_apr: '4月',
  month_may: '5月',
  month_june: '6月',
  month_july: '7月',
  month_aug: '8月',
  month_sept: '9月',
  month_oct: '10月',
  month_nov: '11月',
  month_dec: '12月',

  week_mon: '周一',
  week_tue: '周二',
  week_wed: '周三',
  week_thu: '周四',
  week_fri: '周五',
  week_sat: '周六',
  week_sun: '周日',

  date_popup_close: '关闭',

  //side menu
  side_menu_pwd: '密码',
  side_menu_security_setting: '安全设置',
  side_menu_api_doc: 'API文档',
  side_menu_help_center: '帮助中心',
  side_menu_about: '关于',
  side_menu_version: '版本 ' + Config.version,
  side_menu_logout: '退出登录',

  dialog_logout_confirm_btn: '确定',
  dialog_logout_cancel_btn: '取消',

  dialog_logout_title: '退出登录',
  dialog_logout_content: '确定退出登录吗?',


  //preset
  ok_btn: '好的',
  confirm_btn: '确认',
  cancel_btn: '取消',
  no_ops: '无法操作',
  preset_content_prefix: '这是一个预先定义的 ',
  share_content_prefix: '这是一个分享的 ',

  //step
  step_last_step: '上一步',
  step_next_step: '下一步',
  step_submit: '提交',
  step_save: '保存',

  //basic label
  file_size: '文件大小',
  create_at: '创建时间:',
  update_at: '更新时间:',

  //table
  table_no_data: '没有记录', //No data available
  table_col_label_attr_name: '属性名',
  table_col_label_attr_value: '属性值',
  table_col_label_prop_name: '属性名',
  table_col_label_prop_value: '属性值',
  table_total_record: '记录数: ',
};
