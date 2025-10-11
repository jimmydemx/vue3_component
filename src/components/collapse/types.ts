import type { InjectionKey } from './../../../node_modules/@vue/runtime-core/dist/runtime-core.d';
import type { Ref } from "vue";

export interface CollapseItemProps {
    name: NameType;
    title:string;
    content: string;
    disabled: boolean;
}

export type NameType = string | number;

export interface CollapseProps {
    // 当前打开的items 的name，比如 ref(['1', '2'])
    modelValue: NameType[];
    defaultActive?: string[];
    // 打开一个关闭其它
    accordion?: boolean;
}


export interface CollapseEmits {
    (e: 'update:modelValue', value: NameType[]): void;
    (e: 'change', value: NameType[]): void;
}

export interface CollapseContext{
    activeNames:Ref<NameType[]>;
    handleItemClick:(name:NameType)=>void;
    
}

export const collapseContextKey: InjectionKey<CollapseContext>= Symbol('collpaseContext');