import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDropdownToggle]'
})
export class DropdownToggleDirective {
  @Input() className : string = 'show';
  @Input() appDropdownToggle!: HTMLElement;

  constructor(
    private eleRef: ElementRef,
    private renderer : Renderer2
  ) { }
  
  @HostListener('click', ['$event'])
  onclick(eve: Event) {

    eve.preventDefault();

    const dropdown = this.appDropdownToggle;
    if (dropdown.classList.contains(this.className)) {
      this.renderer.removeClass(dropdown, this.className);
        //class exists, remove

      this.renderer.setAttribute(
        this.eleRef.nativeElement,
        'aria-expanded',
        'false'
      );

    } else {
      this.renderer.addClass(dropdown, this.className);

      this.renderer.setAttribute(
        this.eleRef.nativeElement,
        'aria-expanded',
        'true'
      );

    }

  }
  
}
