import { boot } from 'quasar/wrappers';
import axios, { AxiosInstance } from 'axios';
import { Config } from 'src/config';
import { useI18nLocaleStore } from 'stores/i18n-locale-store';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
  }
}

// Be careful when using SSR for cross-request state pollution
// due to creating a Singleton instance here;
// If any client changes this (global) instance, it might be a
// good idea to move this instance creation inside of the
// "export default () => {}" function below (which runs individually
// for each client)
const api = axios.create({ baseURL: Config.iotExtServer });

const oauthApi = axios.create({ baseURL: Config.oauthServer });

const softApApi = axios.create({ baseURL: Config.defaultSoftApAddress });

api.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    const store = useI18nLocaleStore();
    config.headers.Language = store.locale;
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

oauthApi.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

softApApi.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

export default boot(({ app }) => {
  // for use inside Vue files (Options API) through this.$axios and this.$api

  app.config.globalProperties.$axios = axios;
  // ^ ^ ^ this will allow you to use this.$axios (for Vue Options API form)
  //       so you won't necessarily have to import axios in each vue file

  app.config.globalProperties.$api = api;
  // ^ ^ ^ this will allow you to use this.$api (for Vue Options API form)
  //       so you can easily perform requests against your app's API

  app.config.globalProperties.$oauthApi = oauthApi;

  app.config.globalProperties.$softApApi = softApApi;
});

export { api, oauthApi, softApApi };
