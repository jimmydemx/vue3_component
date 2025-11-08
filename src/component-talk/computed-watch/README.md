computed 有点像Angular中的combineLatest, 当任何一个observable变化时候，都会触发回调函数

```TypeScript
combineLatest([ob1,ob2,ob3].subscribe(([v1,v2,v3])=>{
  console.log(v1,v2,v3);
  title=  'title'+v1+v2+v3;
  
}))

```

watch一般是用来处理`副作用`，比如当count变化时候，修改title

watch 可以监听一个observable，当observable变化时候，会触发回调函数，回调函数有两个参数，第一个参数是新值，第二个参数是旧值
```TypeScript
watch(count, (newCount, oldCount) => {
  console.log(`count changed from ${oldCount} to ${newCount}`);
  title=  'title'+newCount;
});
```

watch也可以监听多个observable，当任意一个observable变化时候，会触发回调函数, newCount是一个数组，数组的每个元素是对应observable的新值
```TypeScript
watch([count,()=>user.age], (newCount, oldCount) => {
  console.log(`count changed from ${oldCount} to ${newCount}`);
  title=  'title'+newCount[0]+newCount[1];
});

// 或者是数组，相当于combineLatest，当任意一个observable变化时候，会触发回调函数

watch([()=>user.age,count],([age_new,count_new],[age_old,count_old])=>{
     console.log(`age changed from ${age_old} to ${age_new}`);
     console.log(`count changed from ${count_old} to ${count_new}`);
});
```




注意：
> watch可能会照成循环调用，导致栈溢出，所以在watch中不要直接修改监听的对象，而是修改其他对象，或者使用deep选项，比如监听count和user.age，那么watch user.age的时候，`不要`在里面修改count，因为count也会触发watch count的回调函数，导致循环调用，同理在watch count时候也不要修改user.age



watch可以加上flush选项，用来指定回调函数的触发时机，默认是渲染结束以前触发，如果设置为post，那么回调函数会在渲染结束以后触发
```TypeScript
watch(count, (newCount, oldCount) => {
  console.log(`count changed from ${oldCount} to ${newCount}`);
  title=  'title'+newCount;
},{
  flush:'sync'
});
```