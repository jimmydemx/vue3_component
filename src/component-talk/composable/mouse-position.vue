<script setup lang="ts">
import { calcuateMousePosition } from './mouse-action';

const {xAxis,yAxis} = calcuateMousePosition();


</script>

<template>
  <div class="mouse-position">
    <h2>mouse position</h2>
    <div>
      <h2>Here are Mouse Positions:</h2>
      <p>x: {{ xAxis }}</p>
      <p>y: {{ yAxis }}</p>
    </div>
  </div>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>