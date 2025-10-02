import { onMounted, onUnmounted, readonly, ref, type Ref } from "vue";


export function calcuateMousePosition(): {
    xAxis: Ref<number, number>,
    yAxis: Ref<number, number>
} {

 const x:Ref<number, number>  = ref<number>(0);
 const y:Ref<number, number>  = ref(0);
 const hanleclick =    (event:MouseEvent)=>{
        x.value =event.clientX;
        y.value= event.clientY;
 };

onMounted(()=>{
    document.addEventListener('click',hanleclick);
}); 


onUnmounted(()=>{
    document.removeEventListener('click',hanleclick);
});

  return {
    xAxis: readonly(x),
    yAxis: readonly(y)
  };
}