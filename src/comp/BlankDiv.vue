<script lang="ts" setup>
interface Props {
  style?: Record<string, string | number> | string;
}
const props = withDefaults(defineProps<Props>(), {
  style: () => ({ width: '100%', height: '10px' })
});
</script>
<template>
  <div :style="props.style"></div>
</template>
