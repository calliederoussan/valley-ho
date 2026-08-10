/**
 * Basic content surface — flat fill, hairline border, 4px radius. No shadow;
 * the brand does not use elevation shadows.
 * @startingPoint section="Components" subtitle="Bordered content surface" viewport="700x160"
 */
export interface CardProps {
  children: React.ReactNode;
  padding?: number | string;
  bordered?: boolean;
  background?: string;
}
