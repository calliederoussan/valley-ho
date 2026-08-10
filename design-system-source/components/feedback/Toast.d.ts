/**
 * Transient inline notification. Consumer controls placement/positioning
 * (e.g. a fixed corner stack) and dismiss timing.
 * @startingPoint section="Components" subtitle="Inline notification banner" viewport="700x100"
 */
export interface ToastProps {
  message: React.ReactNode;
  tone?: 'neutral' | 'moss' | 'clay';
  visible?: boolean;
  onDismiss?: () => void;
}
