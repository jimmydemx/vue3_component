export interface TooltipProps {
  content?: string;
  disabled: boolean;
  trigger: 'hover' | 'click';
  position: 'top' | 'bottom' | 'left' | 'right';
  manual?: boolean;
}

export interface TooltipEmits{
    (e: 'visible-change', value: boolean): void;
}



export interface TooltipInstance{
    show:() => void;
    hide:() => void;
}




