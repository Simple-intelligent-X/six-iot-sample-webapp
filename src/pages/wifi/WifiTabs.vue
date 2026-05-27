<template>
  <q-page>
    <div class="q-pb-lg">
      <PageTabLayout v-bind:tabs="tabs" />
    </div>
  </q-page>
</template>

<script lang="ts">
import { Ref, ref, defineComponent } from 'vue';
import { PageTab } from 'layouts/models';
import { useMultiLangs } from 'components/langs';
import PageTabLayout from 'src/layouts/PageTabLayout.vue';

export default defineComponent({
  components: {
    PageTabLayout,
  },
  setup() {
    const { t } = useMultiLangs();

    const tabs: Ref<PageTab[]> = ref([
      // {
      //   name: 'bindDevice',
      //   label: t('wifi_tab_bind_device'),
      //   to: '/wifi/bindDevice',
      //   replace: true,
      // },
      {
        name: 'myDevice',
        label: t('wifi_tab_my_device'),
        to: '/wifi/myDevice',
        replace: true,
      }
    ]);

    return {
      tabs: tabs,
    };
  },
});
</script>
