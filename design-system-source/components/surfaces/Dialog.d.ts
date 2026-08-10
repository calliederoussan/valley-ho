/**
 * Modal overlay for confirmations and focused tasks. Renders nothing when
 * closed; pass footer buttons (e.g. Button primary/secondary) explicitly.
 * @startingPoint section="Components" subtitle="Modal dialog with overlay" viewport="700x260"
 */
export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}
