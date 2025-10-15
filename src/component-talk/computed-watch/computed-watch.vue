<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';


const count = ref<number>(0);
const buttonStatus = computed(() => {
  return count.value > 10 ? 'disabled' : 'enabled';
});

const user = reactive({
  name: '张三',
  age: 18,
});

watch(()=>user.age, (newUser, oldUser) => {
  console.log(`user changed from ${oldUser} to ${newUser}`);
});

let title:string = "title";

watch(count, (newCount, oldCount) => {
  console.log(`count changed from ${oldCount} to ${newCount}`);
  title=  'title'+newCount;
   user.age ++;

});

watch([()=>user.age,count],([age_new,count_new],[age_old,count_old])=>{
     console.log(`age changed from ${age_old} to ${age_new}`);
     console.log(`count changed from ${count_old} to ${count_new}`);
});


function increment() {
  count.value++;
}
</script>

<template>
  <div class="computed-watch">
    <h2>computed-watch {{ title }}</h2>
    <p>当前计数: {{ count }}</p>
    <button
      :disabled="buttonStatus === 'disabled'"
      @click="increment"
    >
      增加
    </button>
    <p>当前用户年龄: {{ user.age }}</p>
  </div>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>