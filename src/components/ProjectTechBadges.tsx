import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ProjectTechBadgesProps {
  techStack: string[];
  className?: string;
  compact?: boolean;
}

const ProjectTechBadges = ({ techStack, className, compact }: ProjectTechBadgesProps) => {
  const row = useRef<HTMLDivElement>(null);
  const measurements = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const previewTags = techStack.slice(0, 3);
  const hiddenCount = techStack.length - visibleCount;
  const badge = cn('shrink-0 whitespace-nowrap rounded-full py-1 text-xs', compact ? 'px-2' : 'px-3');
  const techBadge = cn(badge, 'bg-android-green/10 text-android-dark');
  const countBadge = cn(badge, 'bg-gray-100 text-gray-700 tabular-nums');

  useLayoutEffect(() => {
    const container = row.current;
    const ruler = measurements.current;
    if (!container || !ruler) return;

    const measure = () => {
      const widths = Array.from(ruler.children, (badge) => badge.getBoundingClientRect().width);
      const countWidth = widths.pop() ?? 0;
      const gap = parseFloat(getComputedStyle(ruler).columnGap);
      let usedWidth = 0;
      let visible = 0;

      for (const width of widths) {
        const nextWidth = usedWidth + (visible ? gap : 0) + width;
        const remaining = techStack.length - visible - 1;
        if (nextWidth + (remaining ? gap + countWidth : 0) > container.clientWidth) break;
        usedWidth = nextWidth;
        visible += 1;
      }

      setVisibleCount(visible);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(ruler);
    return () => observer.disconnect();
  }, [techStack]);

  return (
    <div ref={row} className={cn('relative flex min-w-0 items-center gap-2 overflow-hidden', className)}>
      {previewTags.slice(0, visibleCount).map((tech) => (
        <span key={tech} className={techBadge}>{tech}</span>
      ))}
      {hiddenCount > 0 && (
        <span className={countBadge} aria-label={`${hiddenCount} more technologies`}>+{hiddenCount}</span>
      )}
      <div ref={measurements} aria-hidden="true" className="pointer-events-none invisible absolute flex w-max gap-2">
        {previewTags.map((tech) => (
          <span key={tech} className={techBadge}>{tech}</span>
        ))}
        <span className={countBadge}>+{techStack.length}</span>
      </div>
    </div>
  );
};

export default ProjectTechBadges;
