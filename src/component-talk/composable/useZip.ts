import {type Ref, watch } from "vue";

export function useZip<T extends Array<any>>(sources:T,callback:(values:T)=>void):any{


    let queue : Array<{value:T ,hasChanged:boolean}>=[];

    watch(sources,(changedSources,originalSoruces)=>{
        
       changedSources.reduce((queue,c,index)=>{
          if(!queue?.[index]){
            queue[index] = {
                value:[c],
                hasChanged:c== originalSoruces[index]?false:true
            };
          }else{
            if(originalSoruces[index]!==c){
            queue[index] = {
                value:[...queue[index].value,c],
                hasChanged:true
            };
            }
          } 
          return queue;   
       },queue);

        if(queue.every(q=>q.hasChanged)){
            const params = queue.flatMap(q=>q.value.splice(-1)) as T;
            callback(params);
            queue = queue.map(q=>({value:q.value.splice(-1)&& q.value,hasChanged:false}));
        }
    });
} 