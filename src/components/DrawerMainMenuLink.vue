<template>
  <q-item clickable :to="link" replace :class="{ 'drawer-menu-link-active': active }">
    <q-item-section v-if="icon" avatar>
      <q-icon :name="icon" size="2em" />
    </q-item-section>

    <q-item-section>
      <q-item-label lines="1">{{ title }}</q-item-label>
      <q-item-label caption lines="1">{{ caption }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  props: {
    title: {
      type: String,
      required: true,
    },

    caption: {
      type: String,
      default: '',
    },

    link: {
      type: String,
      default: '#',
    },

    icon: {
      type: String,
      default: '',
    },

    active: {
      type: Boolean,
      default: false,
    },
  },
});
</script>
