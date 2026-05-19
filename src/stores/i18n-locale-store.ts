import { defineStore, Store } from 'pinia';
import { Config } from 'src/config';

export const useI18nLocaleStore = defineStore('i18nlocalestore', {
  state: () => {
    let initialLocale;
    const storedLocale = window.localStorage.getItem('six-iot-i18n-locale');
    if (storedLocale) {
      initialLocale = JSON.parse(storedLocale);
    } else {
      initialLocale = Config.defaultLocale;
    }
    return {
      _localeOptions: [
        { value: 'zh-CN', label: '中文简体' },
        { value: 'en-US', label: 'English' },
      ],
      _locale: initialLocale,
    };
  },

  getters: {
    localeOptions(state) {
      return state._localeOptions;
    },

    locale(state) {
      return state._locale;
    },
  },

  actions: {
    setLocale(locale: string) {
      this._locale = locale;
      //save the locale to the local storage
      window.localStorage.setItem(
        'six-iot-i18n-locale',
        JSON.stringify(this._locale)
      );
      window.location.reload();
    },
  },
});

export const useSimpleSwtichLocaleWatcher = function (
  i18nLocaleStore: Store,
  callback: (locale: { value: string; label: string }) => void
) {
  i18nLocaleStore.$onAction(
    ({
      name, // name of the action
      store, // store instance, same as `someStore`
      args, // array of parameters passed to the action
      after, // hook after the action returns or resolves
      onError, // hook if the action throws or rejects
    }) => {
      // a shared variable for this specific action call
      const startTime = Date.now();
      // this will trigger before an action on `store` is executed
      console.log(`Start "${name}" with params [${args.join(', ')}].`);

      // this will trigger if the action succeeds and after it has fully run.
      // it waits for any returned promised
      after((result) => {
        console.log(
          `Finished "${store} ${name}" after ${
            Date.now() - startTime
          }ms.\nResult: ${result}.`
        );
        if (name == 'setLocale') {
          const locale = store._locale;
          callback(locale);
        }
      });

      // this will trigger if the action throws or returns a promise that rejects
      onError((error) => {
        console.warn(
          `Failed "${name}" after ${
            Date.now() - startTime
          }ms.\nError: ${error}.`
        );
      });
    }
  );
};
