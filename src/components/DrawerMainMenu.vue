<template>
  <q-list>
    <DrawerMainMenuLink v-for="menu in menuLinks" :key="menu.title" v-bind="menu" @click="onLinkClick(menu)"
      :active="menu.active" />
  </q-list>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useI18nLocaleStore } from 'src/stores/i18n-locale-store';
import DrawerMainMenuLink from 'components/DrawerMainMenuLink.vue';

export default defineComponent({
  components: {
    DrawerMainMenuLink,
  },

  setup() {
    const i18nLocaleStore = useI18nLocaleStore();
    let { t, locale } = useI18n({ useScope: 'global' });
    locale.value = i18nLocaleStore.locale;
    let firstEnter = true;
    const menuLinks = ref([
      {
        title: t('main_menu_wifi_device_title'),
        caption: t('main_menu_wifi_device_caption'),
        icon: 'wifi',
        link: '/wifi/myDevice',
        parentLink: '/wifi',
        active: false,
      }
      // {
      //   title: t('main_menu_zigbee_device_title'),
      //   caption: t('main_menu_zigbee_device_caption'),
      //   icon: 'router',
      //   link: '/zigbee/basic',
      //   parentLink: '/zigbee',
      //   active: false,
      // }, 
      // {
      //   title: t('main_menu_ble_device_title'),
      //   caption: t('main_menu_ble_device_caption'),
      //   icon: 'bluetooth',
      //   link: '/ble/basic',
      //   parentLink: '/ble',
      //   active: false,
      // }
    ]);

    function onLinkClick(menu: { active: boolean }) {
      menuLinks.value.forEach((element) => {
        element.active = false;
      });
      menu.active = true;
    }

    function goToLocatedPage() {
      const url = new URL(window.location.href);
      console.debug('url.pathname: ' + url.pathname);

      menuLinks.value.forEach((element) => {
        if (
          url.pathname.includes('update') &&
          url.pathname.startsWith(element.parentLink)
        ) {
          url.pathname = element.link;
        }
      });

      let router = useRouter();
      router.replace(url.pathname);
      let noActiveItemFound = true;
      menuLinks.value.forEach((element) => {
        if (url.pathname.startsWith(element.parentLink)) {
          element.active = true;
          noActiveItemFound = false;
        } else {
          element.active = false;
        }
      });
      if (noActiveItemFound) {
        onLinkClick(menuLinks.value[0]);
        router.replace(menuLinks.value[0].link);
      }
    }

    onMounted(() => {
      if (firstEnter) {
        firstEnter = false;
        goToLocatedPage();
      }
    });

    return {
      menuLinks,
      onLinkClick,
      goToLocatedPage,
    };
  },
});
</script>
