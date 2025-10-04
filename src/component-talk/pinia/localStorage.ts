import type { PiniaPluginContext } from 'pinia';
import { watch } from 'vue';


export function localStorageSync({store}:PiniaPluginContext){

    const savedState =localStorage.getItem(store.$id);
    if(savedState){
        store.$patch(JSON.parse(savedState));
    }
     
    // 当 store 发生变化时，同步到 localStorage
    store.$subscribe(()=>{
        localStorage.setItem(store.$id, JSON.stringify(store.$state));
        console.log("store 发生变化时，同步到 localStorage", store.$state);
        
         // 这里的 store 就是 counter store 的实例
         //您传递一个函数 () => store.count 时，您是在告诉 watch：“请监视这个函数返回的值”
         // 您都可以直接访问 store.count。这实际上是访问 store.state.count 的一个方便的快捷方式。Pinia 为我们处理了这种代理
        if(store.$id === 'counter'){
            watch(()=>store.count,(newValue,oldValue)=>{
                console.log(`进入了counter变化的副作用，counter值由${oldValue} 变为 ${newValue}`);
            });
        
        }    
    });



}