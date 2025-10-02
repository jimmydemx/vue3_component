<script setup lang="ts">
import { calcuateMousePosition } from './mouse-action';
import { URLLoader } from './url-loader';

const {xAxis,yAxis} = calcuateMousePosition();
const {result, sendRequest} = URLLoader<{message:string}>("https://dog.ceo/api/breeds/image/random");

</script>

<template>
  <div class="mouse-position">
    <h2>mouse position</h2>
    <div>
      <h2>Here are Mouse Positions:</h2>
      <p>x: {{ xAxis }}</p>
      <p>y: {{ yAxis }}</p>
    </div>
    <div>
      <img
        :src="result?.message as string"
        alt=""
      > 
    </div>
  </div>
  <div>
    <button @click="sendRequest">
      Get Random Dog Image
    </button>
  </div>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>