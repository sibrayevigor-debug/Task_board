import { ApplicationRef, ComponentFactoryResolver, ComponentRef, Directive, ElementRef, EmbeddedViewRef, HostListener, Injector, Input, OnDestroy } from '@angular/core';
import { TooltipComponent } from '../component/tooltip-component/tooltip-component.component';

@Directive({
  selector: '[tooltip]'
})
export class TooltipDirective implements OnDestroy{
  // Текст подсказки, передается из HTML: [tooltip]="'Текст'" или просто tooltip="Текст"
  @Input() tooltip='';

  // Ссылка на динамически созданный компонент (чтобы потом можно было его уничтожить)
  private componentRef: ComponentRef<any> | null = null;


  constructor(
    private elementRef: ElementRef,
    private appRef: ApplicationRef,
    private componentFactoryResolver: ComponentFactoryResolver,
    private injector: Injector) {}
     

    // Событие: курсор уходит с элемента
    @HostListener('mouseleave')
    omMouseLeave():void{
      this.destroy();
    }

    ngOnDestroy():void
    {
      this.destroy();
    }

    // Метод уничтожения тултипа
    destroy():void{
      if(this.componentRef !==null){
        this.appRef.detachView(this.componentRef.hostView);
        this.componentRef.destroy();
        this.componentRef = null;
      }
    }

    // Событие: курсор наведен на элемент
    @HostListener('mouseenter')
    onMouseEnter():void{
      if(this.componentRef === null){
        const componentRef =
          this.componentFactoryResolver.resolveComponentFactory(
             TooltipComponent);
        this.componentRef = componentRef.create(this.injector);
        this.appRef.attachView(this.componentRef.hostView);
        const domElem =
          (this.componentRef.hostView as EmbeddedViewRef<any>)
            .rootNodes[0] as HTMLLIElement;
        document.body.appendChild(domElem);
        this.setTooltipComponentProperty();
      }
    }

    // Установка текста и позиции для тултипа
     private setTooltipComponentProperty(){
      if(this.componentRef !== null){
        this.componentRef.instance.tooltip = this.tooltip;
        const {left, right, bottom} =
        this.elementRef.nativeElement.getBoundingClientRect();
        this.componentRef.instance.left =(right - left) / 2 + left;
        this.componentRef.instance.top = bottom;
      }
    }
}
