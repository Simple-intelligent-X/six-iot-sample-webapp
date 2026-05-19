<!-- A uniformed Tab layout -->
<template>
  <div class="row bg-grey-1">
    <div class="col">
      <q-tabs v-model="tab" align="left">
        <q-route-tab v-for="tab in tabs" :key="tab.name" v-bind="tab" no-caps>
        </q-route-tab>
      </q-tabs>
    </div>
  </div>
  <router-view />
</template>

<script lang="ts">
import { ref, PropType, defineComponent } from 'vue';
import { PageTab } from 'layouts/models';

export default defineComponent({
  props: {
    tabs: {
      type: Array as PropType<PageTab[]>,
      default: () => [],
    },
  },

  setup(props) {
    return {
      tab: ref(!props.tabs || props.tabs.length == 0 ? '' : props.tabs[0].name),
    };
  },
});
</script>
