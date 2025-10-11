<script setup lang="ts">
// import PiniaExample from './component-talk/pinia/pinia-example.vue';
// import TestButton from './components/button/test-button.vue';
import UseCustomInput from './component-talk/v-model/use-custom-input.vue';
import Collapse from './components/collapse/Collapse.vue';
import CollapseItem from './components/collapse/CollapseItem.vue';
import UseSlot from './component-talk/slots/use-slot.vue';
import { ref } from 'vue';

const initialActiveNames = ref<string[]>([]);

</script>

<!-- <script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style> -->
<template>
  <div>
    <!-- <Father /> -->
    <!-- <RefReactive />
    <LifeCycle /> -->
    <!-- <Provide /> -->
    <!-- <MousePosition /> -->
    <!-- <PiniaExample />
    <TestButton />
    <a
      href="https://vite.dev"
      target="_blank"
    >
      fawfwaf
    </a> -->

    <Collapse
      v-model="initialActiveNames"
      :accordion="true"
    >
      <CollapseItem
        name="1"
        title="111"
        content="fwfwf"
        :disabled="false"
      >
        <template #title>
          title1
        </template>
        <div>
          2342
          <div>fwaefawef</div>
        </div>
      </CollapseItem>
      <CollapseItem
        name="2"
        title="234"
        content="fwfFEFwf"
        :disabled="false"
      >
        <template #title>
          title2
        </template>
        <div>current {{ initialActiveNames }}</div>
      </CollapseItem>
    </Collapse>
  </div>

  <UseCustomInput />
  <UseSlot />
</template>