import { useLayoutEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { ArrowRight } from 'lucide-react';

// The link remains a single native target with a single accessible label.
export function InkLink({ children, ...props }: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} className="lesson-start">
    <span>{children}</span>
    <span className="ink-arrow" aria-hidden="true"><ArrowRight size={19}/><ArrowRight size={19}/></span>
  </a>;
}

// Keep content visible in prerendered HTML, while loading JS and on reduced motion.
export function revealOnce(node: HTMLElement | null) {
  if (!node || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    node.classList.add('in-view');
    observer.disconnect();
  }, { rootMargin: '0px 0px -5% 0px' });
  observer.observe(node);
  return () => observer.disconnect();
}

// Slides between real link/button bounds, including wrapped rows and scrolled mobile nav.
export function ActiveInk({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const ink = ref.current!;
    const group = ink.parentElement!;
    const active = group.querySelector<HTMLElement>(':scope > :is([aria-current="page"],[aria-pressed="true"])');
    if (!active) {
      ink.hidden = true;
      return;
    }
    const measure = () => {
      ink.hidden = false;
      ink.style.width = active.offsetWidth + 'px';
      ink.style.height = active.offsetHeight + 'px';
      ink.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
    };
    measure();
    const resize = new ResizeObserver(measure);
    for (const child of group.children) if (child !== ink) resize.observe(child);
    resize.observe(group);
    return () => resize.disconnect();
  }, [value]);
  return <span className="active-ink" aria-hidden="true" ref={ref}/>;
}

// Two printed layers share a dot pitch. The brighter one follows the pointer.
export function PaperField() {
  return <span className="paper-field" aria-hidden="true"/>;
}
