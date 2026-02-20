import { Directive, ElementRef, AfterViewInit, OnDestroy, inject } from '@angular/core';

@Directive({
  selector: '[appFitText]',
  standalone: true,
})
export class FitTextDirective implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef);
  private resizeObserver?: ResizeObserver;
  private mutationObserver?: MutationObserver;

  ngAfterViewInit() {
    this.fitText();
    this.setupObservers();
  }

  ngOnDestroy() {
    this.resizeObserver?.disconnect();
    this.mutationObserver?.disconnect();
  }

  private setupObservers() {
    // Observe window resize
    this.resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(() => this.fitText());
    });

    // Observe both the element's parent and the document body for viewport changes
    if (this.el.nativeElement.parentElement) {
      this.resizeObserver.observe(this.el.nativeElement.parentElement);
    }
    this.resizeObserver.observe(document.body);

    // Observe text content changes
    this.mutationObserver = new MutationObserver(() => {
      requestAnimationFrame(() => this.fitText());
    });
    this.mutationObserver.observe(this.el.nativeElement, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }

  private fitText() {
    const element = this.el.nativeElement as HTMLElement;
    const parent = element.parentElement;
    if (!parent) return;

    // Check if this is a quote element
    const isQuote = element.closest('.quote') !== null;

    // Completely reset all inline styles to get fresh CSS values
    element.style.fontSize = '';
    element.style.whiteSpace = '';
    element.style.display = '';

    // Force a reflow to ensure we get accurate measurements
    void element.offsetWidth;

    // Start with nowrap to test if text fits on one line
    element.style.whiteSpace = 'nowrap';

    // Another reflow after setting nowrap
    void element.offsetWidth;

    // Get the computed max font size from CSS (after reset)
    const computedStyle = window.getComputedStyle(element);
    const maxFontSize = parseFloat(computedStyle.fontSize);

    // Get viewport width for safety check
    const viewportWidth = window.innerWidth;

    // Calculate available width - use 98% of viewport width
    const availableWidth = viewportWidth * 0.98;

    // Check if text fits with max font size
    if (element.scrollWidth <= availableWidth) {
      // Text fits! Keep the CSS font size
      return;
    }

    // Start with max font size and reduce until it fits
    let fontSize = maxFontSize;
    const minFontSize = 16; // Absolute minimum readable size

    // Set initial font size
    element.style.fontSize = `${fontSize}px`;

    // Reduce font size until text fits
    let iterations = 0;
    const maxIterations = 200;

    while (
      element.scrollWidth > availableWidth &&
      fontSize > minFontSize &&
      iterations < maxIterations
    ) {
      fontSize -= 1; // Reduce by 1px for precise fitting
      element.style.fontSize = `${fontSize}px`;
      iterations++;
    }

    // Final check - if still overflowing at minimum size
    if (element.scrollWidth > availableWidth) {
      element.style.fontSize = `${minFontSize}px`;

      // For quotes, allow wrapping if it doesn't fit at 16px
      if (isQuote) {
        element.style.whiteSpace = 'normal';
      }
    }
  }
}
