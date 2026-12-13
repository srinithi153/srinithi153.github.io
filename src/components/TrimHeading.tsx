import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

/** Section heading that opens from condensed to wide the first time it's seen, like pulling out a trimmed clip. */
export function TrimHeading({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, seen] = useInView<HTMLHeadingElement>();
  return (
    <h2 ref={ref} data-in={seen} className={`trim-heading ${className}`}>
      {children}
    </h2>
  );
}
