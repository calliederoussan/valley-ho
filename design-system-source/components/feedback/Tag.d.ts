/**
 * Removable label chip for filters, selections, or applied categories.
 * @startingPoint section="Components" subtitle="Removable filter chip" viewport="700x80"
 */
export interface TagProps {
  children: React.ReactNode;
  onRemove?: () => void;
  tone?: 'neutral' | 'moss' | 'clay';
}
