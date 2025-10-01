<script lang="ts">
import  { defineComponent, reactive } from 'vue';


export default defineComponent({
    name: 'RefReactive',
    setup(){
        const user =reactive({
            name:'张三',
            age:18
        });
        const changeName=()=>{
            user.name='李四';
        };
        const  addAge=()=>{
            user.age++;
        };

        return {
            user,
            changeName,
            addAge
        };
    }  
});

</script>

<template>
  <div>
    <p>姓名：{{ user.name }}</p>
    <p>年龄：{{ user.age }}</p>
    <button @click="changeName">
      改名
    </button>
    <button @click="addAge">
      增加年龄
    </button>
  </div>
</template>