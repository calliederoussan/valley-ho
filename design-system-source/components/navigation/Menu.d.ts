/**
 * Click-triggered dropdown menu of actions, anchored to a trigger element.
 * Intentional addition — not in the base brief, added because the brand's
 * multi-page nav needs an overflow/action menu pattern.
 * @startingPoint section="Components" subtitle="Click-triggered action menu" viewport="700x140"
 */
export interface MenuItem {
  label: string;
  onSelect?: () => void;
  disabled?: boolean;
}
export interface MenuProps {
  trigger: React.ReactNode;
  items: MenuItem[];
  align?: 'left' | 'right';
}
