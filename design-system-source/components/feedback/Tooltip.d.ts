/**
 * Hover label for supplemental context on an icon or truncated control.
 * @startingPoint section="Components" subtitle="Hover context label" viewport="700x100"
 */
export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom';
}
