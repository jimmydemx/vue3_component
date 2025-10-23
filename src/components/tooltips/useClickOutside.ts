import { onMounted, onUnmounted, type Ref } from "vue";

/**
 * 
 * @param elementRef 触发事件的元素ref
 * @param callback 点击外部元素时调用的回调函数
 * @returns 移除事件监听的函数
 *  event.target 点击事件的目标元素
 */
export const useClickOutside = (elementRef: Ref<HTMLElement | undefined>, callback: () => void) => {
    const handleClick = (event: MouseEvent) => {
        if (elementRef.value && !elementRef.value.contains(event.target as Node)) {
            callback();
        }
    };

    onMounted(() => {
        document.addEventListener('click', handleClick);
    });
    onUnmounted(() => {
        document.removeEventListener('click', handleClick);
    });

    // document.addEventListener('click', handleClick);

    // return () => {
    //     document.removeEventListener('click', handleClick);
    // };
};