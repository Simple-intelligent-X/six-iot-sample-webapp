<!-- Use this layout to formalize all the page content layout and style,
  it normally consists of one tabbed header and a content panel -->
<template>
  <div v-if="isExpansionHeader" class="q-ma-sm page-panel-expansion-header">
    <q-list class="q-pt-sm q-pb-sm">
      <q-expansion-item
        dense
        dense-toggle
        expand-separator
        :icon="headerIcon"
        :label="headerTitle"
        v-model="isHeaderOpen"
      >
        <div class="q-pl-sm q-pt-sm page-action-bar">
          <!--this slot to include the action items-->
          <slot name="page-action-bar"> </slot>
        </div>
      </q-expansion-item>
    </q-list>
  </div>

  <div
    class="q-ma-sm q-pt-sm q-pl-sm q-pb-sm page-panel-content"
    :class="panelContentClass"
  >
    <slot name="page-panel-content"></slot>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType, computed, Ref, toRef, ref } from 'vue';
import { PagePanel, PanelHeaderType } from 'layouts/models';

//Use this function to transfer the normally readonly props to local reactive data
function useHeader(panel: Ref<PagePanel>) {
  const isExpansionHeader = computed(
    () => panel.value.header == PanelHeaderType.EXPANSION
  );
  const isStepHeader = computed(
    () => panel.value.header == PanelHeaderType.STEPS
  );
  const isNoHeader = computed(() => panel.value.header == PanelHeaderType.NONE);
  const headerIcon = computed(() => panel.value.headerIcon);
  const headerTitle = computed(() => panel.value.headerTitle);

  const panelContentClass = computed(() => panel.value.panelContentClass);

  //will not use computed, computed is normally readonly
  const isHeaderOpen = ref(panel.value.headerOpen);

  console.debug('useHeader .... ' + isHeaderOpen.value);
  return {
    isExpansionHeader,
    isStepHeader,
    isNoHeader,
    isHeaderOpen,
    headerIcon,
    headerTitle,
    panelContentClass,
  };
}

export default defineComponent({
  //parent need to transfer the PagePanel prop to instruct how to compose this page
  props: {
    panel: {
      type: Object as PropType<PagePanel>,
      required: true,
    },
  },

  setup(props) {
    return {
      //refer to 'panel' prop in the props argument
      ...useHeader(toRef(props, 'panel')),
    };
  },
});
</script>
