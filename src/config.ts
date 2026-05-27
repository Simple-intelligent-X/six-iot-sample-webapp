export class Config {
  static version = '1.0.0';
  static defaultLocale = 'zh-CN';

  // static oauthClientId = 'iot_sample_client';
  // static protocol = 'http';
  // static oauthServerDomain = '127.0.0.1:9001';
  // static iotMgtServerDomain = '127.0.0.1:7002';
  // static appRootDomain = '127.0.0.1:8089'

  static oauthClientId = 'iot_sample_client';
  static protocol = 'https';
  static oauthServerDomain = '08d7db.app.shuhenglianchang.com';
  static iotMgtServerDomain = 'mgt.iot.shuhenglianchang.com';
  static appRootDomain = 'sample.iot.shuhenglianchang.com'

  static oauthClientScopes = 'openid profile';

  static appRootUrl = this.protocol + '://' + this.appRootDomain + '/';
  //static oauthServer = this.protocol + '://' + this.oauthServerDomain;
  static oauthServer = this.protocol + '://' + this.oauthServerDomain;
  static logoutUrl = this.oauthServer + '/logout';
  static postLogoutRedirect = this.oauthServer + '/logout_sso_session';
  static resetPwdURL = '/login/pwd/reset';
  static securitySettingURL = '/account/security/setting';
  static iotMgtServer = this.protocol + '://' + this.iotMgtServerDomain;

  static appIconUrl = 'https://six-iam.obs.cn-east-3.myhuaweicloud.com/six-logo.png';

  static productId: string | undefined = undefined;
  static deviceGuid: string | undefined = undefined;
  static defaultSoftApAddress = 'http://192.168.4.1';
  static userGuid: string | undefined = undefined;

  static mqtt_connection = {
    protocol: 'wss',
    //host: '192.168.31.22',
    //host: '60.204.239.55',
    host: 'shuhenglianchang.com',
    // ws: 8083; wss: 8084
    //port: 8083,
    port: 30084,
    endpoint: '/mqtt',
    // for more options, please refer to https://github.com/mqttjs/MQTT.js#mqttclientstreambuilder-options
    clean: true,
    connectTimeout: 30 * 1000, // ms
    reconnectPeriod: 4000, // ms
    clientId: 'emqx_vue_' + Math.random().toString(16).substring(2, 8),
    // auth
    username: 'emqx_test',
    password: 'emqx_test',
  }
}
