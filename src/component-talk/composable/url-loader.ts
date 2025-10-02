import axios from "axios";
import { reactive, toRefs } from "vue";

interface URLFormatted<T>{
    result:T | null,
    loading:boolean,
    error:unknown,
} 

export function URLLoader<T>(url:string){

 const data= reactive<URLFormatted<T>>({
    result:null,
    loading:true,
    error:null
 });

 const sendRequest=()=>{
    data.loading = true;
     axios.get(url).then(rawData=>{
    data.result = rawData.data;
 }).catch(e=>{
    data.error = e;
 }).finally(()=>{
    data.loading = false;
 });
};

    sendRequest();




 return {
    ...toRefs(data),
    sendRequest,
 };
}