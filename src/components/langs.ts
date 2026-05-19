import { useI18n } from 'vue-i18n';
import { useI18nLocaleStore } from 'src/stores/i18n-locale-store';

// by convention, composable function names start with "use"
export function useMultiLangs() {
  const i18nLocaleStore = useI18nLocaleStore();
  const { t, locale } = useI18n({ useScope: 'global' });
  locale.value = i18nLocaleStore.locale;
  // expose managed state as return value
  return { t };
}
