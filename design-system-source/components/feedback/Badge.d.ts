/**
 * Small status/category label. Uppercase, matches the brand's eyebrow-label
 * treatment.
 * @startingPoint section="Components" subtitle="Status label" viewport="700x80"
 */
export interface BadgeProps {
  children: React.ReactNode;
  tone?: 'neutral' | 'moss' | 'clay';
}
