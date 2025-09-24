import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({ selector: '[appUppercase]' })
export class UppercaseDirective {
  constructor(private el: ElementRef<HTMLInputElement>) {}

  @HostListener('input', ['$event.target.value'])
  onInput(value: string) {
    const upper = value.toUpperCase();
    this.el.nativeElement.value = upper;
    this.el.nativeElement.dispatchEvent(new Event('input', { bubbles: true }));
  }
}