/**
 * Square icon-only button for toolbars and compact actions. Always pass an
 * ariaLabel since there is no visible text.
 * @startingPoint section="Components" subtitle="Icon-only action button" viewport="700x100"
 */
export interface IconButtonProps {
  icon: React.ReactNode;
  ariaLabel: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
}
