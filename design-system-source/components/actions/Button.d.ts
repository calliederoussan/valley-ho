/**
 * Primary call-to-action control. Use `primary` for the main action on a
 * screen, `secondary` for a paired alternate action, `ghost` for inline
 * text-style links/actions.
 * @startingPoint section="Components" subtitle="Primary / secondary / ghost button" viewport="700x120"
 */
export interface ButtonProps {
  /** Visual treatment. @default 'primary' */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Size. @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  children: React.ReactNode;
}
